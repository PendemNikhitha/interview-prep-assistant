import os
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq, RateLimitError

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

client = Groq(api_key=os.getenv("LLM_API_KEY"))

try:
    r = client.chat.completions.with_raw_response.create(
        model=os.getenv("LLM_MODEL"),
        messages=[{"role": "user", "content": "Say OK"}],
        max_completion_tokens=50,
    )
    print("Request succeeded: you are not rate limited right now")
    for k, v in r.headers.items():
        if "ratelimit" in k.lower() or "retry" in k.lower():
            print(k, "=", v)
except RateLimitError as e:
    print("Rate limited")
    print(e.message)
    for k, v in e.response.headers.items():
        if "ratelimit" in k.lower() or "retry" in k.lower():
            print(k, "=", v)