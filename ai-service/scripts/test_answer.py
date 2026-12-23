import csv
import os
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq

ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env")

API_KEY = os.getenv("LLM_API_KEY")
MODEL = os.getenv("LLM_MODEL")
if not API_KEY or not MODEL:
    raise SystemExit("Set LLM_API_KEY and LLM_MODEL in ai-service/.env")

DATA = ROOT / "data" / "questions" / "askedbefore_converted.csv"

SYSTEM = (
    "You write reference answers for a computer science interview question bank. "
    "Give a correct, concise answer that a strong candidate would give, in 3 to 6 "
    "sentences (about 60 to 120 words). Use plain text only: no markdown, no "
    "headings, no preamble. For behavioral or HR questions, describe a strong "
    "structured way to answer, using the STAR method where it fits."
)

with open(DATA, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))

picked, seen = [], set()
for r in rows:
    if r["topic"] in ("DSA", "DBMS", "HR") and r["topic"] not in seen:
        seen.add(r["topic"])
        picked.append(r)

client = Groq(api_key=API_KEY)

for r in picked:
    resp = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": SYSTEM},
            {
                "role": "user",
                "content": f"Topic: {r['topic']}\nDifficulty: {r['difficulty']}\nQuestion: {r['question']}",
            },
        ],
        temperature=0.2,
        max_completion_tokens=1500,
    )
    choice = resp.choices[0]
    print(f"[{r['topic']}/{r['difficulty']}] {r['question']}")
    print(choice.message.content)
    print(f"(finish_reason={choice.finish_reason}, tokens={resp.usage.total_tokens})")
    print("-" * 60)