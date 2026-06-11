from typing import Optional
from app.config import settings
from langchain_groq import ChatGroq
from langchain_community.embeddings import HuggingFaceEmbeddings

def generate_response(prompt: str, context: str) -> str:
    body = f"Nutrition knowledge:\n{context}\n\nUser request:\n{prompt}\n\nProvide a clear professional nutrition recommendation."
    try:
        llm = ChatGroq(
            model_name=settings.llm_model, 
            api_key=settings.groq_api_key
        )
        response = llm.invoke(body)
        return response.content
    except Exception as e:
        print(f"Error generating response: {e}")
        return 'Unable to generate a response at this time.'

def embed_text(text: str) -> list[float]:
    try:
        embeddings = HuggingFaceEmbeddings(
            model_name=settings.embedding_model
        )
        return embeddings.embed_query(text)
    except Exception as e:
        print(f"Error embedding text: {e}")
        return []
