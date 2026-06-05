from mistralai import Mistral
import os
from dotenv import load_dotenv

load_dotenv()

client = Mistral(
    api_key=os.getenv("MISTRAL_API_KEY")
)

def detect_sentiment(message: str):

    prompt = f"""
    Classify the sentiment of this customer message.

    Possible labels:
    - positive
    - neutral
    - negative

    Message:
    {message}

    Return ONLY the label.
    """

    response = client.chat.complete(
        model="mistral-small-latest",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    sentiment = response.choices[0].message.content.strip()

    return sentiment