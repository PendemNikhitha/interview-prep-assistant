from pathlib import Path

import chromadb

BASE_DIR = Path(__file__).resolve().parents[2]
VECTOR_PATH = BASE_DIR / "data" / "vectorstore"

_client = None


def get_collection():
    global _client
    if _client is None:
        _client = chromadb.PersistentClient(path=str(VECTOR_PATH))
    return _client.get_or_create_collection(
        name="interview_questions",
        metadata={"hnsw:space": "cosine"},
    )