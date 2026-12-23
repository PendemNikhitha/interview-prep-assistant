import os
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

key = os.getenv("LLM_API_KEY")
if not key:
    raise SystemExit("LLM_API_KEY is missing in ai-service/.env")

client = Groq(api_key=key)
for m in sorted(client.models.list().data, key=lambda m: m.id):
    print(m.id)