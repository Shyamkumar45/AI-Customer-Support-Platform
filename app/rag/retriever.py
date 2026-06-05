from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vectorstore = Chroma(
    persist_directory="chroma_db",
    embedding_function=embeddings
)

def retrieve_context(query: str):

    docs = vectorstore.similarity_search(
        query,
        k=2
    )

    context = "\n".join(
        [doc.page_content for doc in docs]
    )

    return context