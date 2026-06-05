from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from pydantic import BaseModel
from dotenv import load_dotenv
from mistralai import Mistral
from sqlalchemy.orm import Session

from app.agents.sentiment_agent import detect_sentiment
from app.agents.escalation_agent import should_escalate
from app.rag.retriever import retrieve_context

from app.db.database import SessionLocal, engine
from app.db.models import Base, Conversation

import os

load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

# FastAPI app
app = FastAPI()

# Serve frontend
app.mount(
    "/frontend",
    StaticFiles(directory="frontend"),
    name="frontend"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mistral client
client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)

# Request model
class ChatRequest(BaseModel):
    session_id: str
    message: str

# Root route
@app.get("/")
def home():

    return {
        "message": "AI Support Agent Running"
    }

# Chat route
@app.post("/chat")
def chat(request: ChatRequest):

    try:

        db: Session = SessionLocal()

        # Retrieve previous conversations
        previous_chats = (
            db.query(Conversation)
            .filter(
                Conversation.session_id ==
                request.session_id
            )
            .all()
        )

        # Base system prompt
        messages = [
            {
                "role": "system",
                "content": (
                    "You are a helpful AI "
                    "customer support assistant."
                )
            }
        ]

        # ============================================
        # MEMORY
        # ============================================

        # Add previous conversations
        for chat in previous_chats:

            messages.append({
                "role": "user",
                "content": chat.user_message
            })

            messages.append({
                "role": "assistant",
                "content": chat.ai_response
            })

        # ============================================
        # CONDITIONAL RAG
        # ============================================

        support_keywords = [
            "refund",
            "return",
            "order",
            "shipping",
            "delivery",
            "product",
            "cancel",
            "payment"
        ]

        message_lower = request.message.lower()

        use_rag = any(
            word in message_lower
            for word in support_keywords
        )

        if use_rag:

            context = retrieve_context(
                request.message
            )

            messages.append({
                "role": "system",
                "content": f"""
                You are a professional AI customer support assistant.

                Use the retrieved company data internally
                to help answer customer questions.

                IMPORTANT RULES:
                - Keep responses short and conversational.
                - Do NOT provide detailed data analysis.
                - Do NOT expose raw internal records.
                - Do NOT mention product IDs, order IDs,
                user IDs, or database fields unless asked.
                - Summarize insights naturally.
                - Respond like a real support representative.
                - Keep answers under 3-5 sentences.
                - Focus on helping the customer.

                Company Context:
                {context}
                """
            })

        # ============================================
        # CURRENT USER MESSAGE
        # ============================================

        messages.append({
            "role": "user",
            "content": request.message
        })

        # ============================================
        # SENTIMENT ANALYSIS
        # ============================================

        sentiment = detect_sentiment(
            request.message
        )

        # ============================================
        # ESCALATION CHECK
        # ============================================

        escalation = should_escalate(
            sentiment,
            request.message
        )

        # ============================================
        # LLM RESPONSE
        # ============================================

        response = client.chat.complete(
            model="mistral-small-latest",
            messages=messages
        )

        reply = (
            response
            .choices[0]
            .message
            .content
        )

        # ============================================
        # SAVE CONVERSATION
        # ============================================

        new_chat = Conversation(
            session_id=request.session_id,
            user_message=request.message,
            ai_response=reply
        )

        db.add(new_chat)
        db.commit()

        # ============================================
        # RETURN RESPONSE
        # ============================================

        return {
            "response": reply,
            "sentiment": sentiment,
            "escalation": escalation
        }

    except Exception as e:

        return {
            "response": f"Backend Error: {str(e)}",
            "sentiment": "neutral",
            "escalation": {
                "escalate": False,
                "reason": "System Error"
            }
        }