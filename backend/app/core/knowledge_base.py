from langchain_community.vectorstores.faiss import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings
from app.config import settings
from app.utils.nutrition_data import build_document_index
from app.core.llm_client import embed_text

class NutritionKnowledgeBase:
    def __init__(self):
        self.embeddings = HuggingFaceEmbeddings(
            model_name=settings.embedding_model
        )
        self.index = self._build_index()

    def _build_index(self) -> FAISS:
        documents = build_document_index()
        texts = [item['text'] for item in documents]
        metadatas = [{'category': item['category']} for item in documents]
        return FAISS.from_texts(texts, self.embeddings, metadatas=metadatas)

    def query(self, prompt: str, top_k: int = 4):
        results = self.index.similarity_search(prompt, k=top_k)
        return '\n'.join([f"[{doc.metadata['category']}] {doc.page_content}" for doc in results])

knowledge_base = NutritionKnowledgeBase()
