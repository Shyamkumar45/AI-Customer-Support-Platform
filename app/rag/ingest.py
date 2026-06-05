import pandas as pd

from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings

def ingest_docs():

    df = pd.read_csv("ecommerce_returns_synthetic_data.csv")

    text_data = []

    for _, row in df.iterrows():

        row_text = " | ".join(
            [f"{col}: {row[col]}" for col in df.columns]
        )

        text_data.append(row_text)

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=300,
        chunk_overlap=50
    )

    chunks = splitter.create_documents(text_data)

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )

    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory="chroma_db"
    )

    vectorstore.persist()

    print("CSV data ingested successfully")

if __name__ == "__main__":
    ingest_docs()