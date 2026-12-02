from fastapi import FastAPI

app = FastAPI(title="Interview Prep AI Service")


@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-service"}