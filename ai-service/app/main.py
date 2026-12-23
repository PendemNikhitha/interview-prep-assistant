from typing import Optional

from fastapi import FastAPI, Query

from app.rag.retriever import retrieve

app = FastAPI(title="Interview Prep AI Service")


@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-service"}


@app.get("/retrieve")
def retrieve_questions(
    query: str = Query(..., min_length=2),
    topic: Optional[str] = None,
    difficulty: Optional[str] = None,
    role: Optional[str] = None,
    n: int = Query(3, ge=1, le=10),
):
    results = retrieve(query, topic, difficulty, role, n)
    return {"count": len(results), "results": results}