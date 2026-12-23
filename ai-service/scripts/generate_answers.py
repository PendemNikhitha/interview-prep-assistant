import argparse
import csv
import os
import time
from pathlib import Path

from dotenv import load_dotenv
from groq import (
    APIConnectionError,
    APIStatusError,
    Groq,
    InternalServerError,
    RateLimitError,
)

ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env")

API_KEY = os.getenv("LLM_API_KEY")
MODEL = os.getenv("LLM_MODEL")
if not API_KEY or not MODEL:
    raise SystemExit("Set LLM_API_KEY and LLM_MODEL in ai-service/.env")

DATA_DIR = ROOT / "data" / "questions"
SRC = DATA_DIR / "askedbefore_converted.csv"
OUT = DATA_DIR / "askedbefore_answered.csv"

SOURCE_BASE = "AskedBefore (CC BY 4.0)"
FIELDS = [
    "orig_id",
    "topic",
    "subtopic",
    "difficulty",
    "role",
    "question",
    "reference_answer",
    "source",
]

SYSTEM = (
    "You write reference answers for a computer science interview question bank. "
    "Give a correct, concise answer that a strong candidate would give, in 3 to 6 "
    "sentences (about 60 to 120 words). Use plain text only: no markdown, no "
    "headings, no preamble. For behavioral or HR questions, describe a strong "
    "structured way to answer, using the STAR method where it fits."
)

MAX_CONSECUTIVE_FAILURES = 5


class StopRun(Exception):
    pass


def read_rows(path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def save(rows, path):
    tmp = path.with_suffix(".tmp")
    with open(tmp, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(rows)
    os.replace(tmp, path)


def retry_after(err):
    try:
        value = err.response.headers.get("retry-after")
        return float(value) if value else None
    except Exception:
        return None


def ask(client, row, max_tokens):
    kwargs = dict(
        model=MODEL,
        messages=[
            {"role": "system", "content": SYSTEM},
            {
                "role": "user",
                "content": (
                    f"Topic: {row['topic']}\n"
                    f"Difficulty: {row['difficulty']}\n"
                    f"Question: {row['question']}"
                ),
            },
        ],
        temperature=0.2,
        max_completion_tokens=max_tokens,
    )
    if "gpt-oss" in MODEL:
        kwargs["reasoning_effort"] = "low"
    return client.chat.completions.create(**kwargs)


def get_answer(client, row):
    """Returns (text, None) on success or (None, reason) on failure."""
    reason = "unknown"
    for attempt in range(6):
        try:
            for max_tokens in (1500, 3500):
                resp = ask(client, row, max_tokens)
                choice = resp.choices[0]
                text = (choice.message.content or "").strip()
                if text and choice.finish_reason != "length":
                    return text, None
                reason = (
                    f"empty or cut-off answer "
                    f"(finish_reason={choice.finish_reason}, max_tokens={max_tokens})"
                )
            return None, reason
        except RateLimitError as e:
            wait = retry_after(e) or min(5 * 2**attempt, 60)
            reason = f"rate limited: {getattr(e, 'message', e)}"
            if wait > 1800:
                raise StopRun(
                    f"Groq asks for a {int(wait)}s wait, which looks like a daily "
                    f"limit. Progress is saved; run the script again later.\n  {reason}"
                )
            if wait > 5:
                print(f"  Rate limited. Waiting {int(wait)}s...")
            time.sleep(wait + 1)
        except (APIConnectionError, InternalServerError) as e:
            reason = f"{type(e).__name__}: {e}"
            time.sleep(min(3 * 2**attempt, 30))
        except APIStatusError as e:
            return None, f"{type(e).__name__} {e.status_code}: {e.message}"
    return None, reason


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=0, help="max new answers this run")
    parser.add_argument("--delay", type=float, default=2.0, help="seconds between calls")
    parser.add_argument("--topic", help="only this topic, e.g. DBMS")
    args = parser.parse_args()

    done = {}
    if OUT.exists():
        for r in read_rows(OUT):
            if (r["reference_answer"] or "").strip():
                done[r["orig_id"]] = r

    rows = [done.get(r["orig_id"], r) for r in read_rows(SRC)]
    already = sum(1 for r in rows if (r["reference_answer"] or "").strip())

    todo = [
        r
        for r in rows
        if not (r["reference_answer"] or "").strip()
        and (not args.topic or r["topic"] == args.topic.upper())
    ]
    if args.limit:
        todo = todo[: args.limit]

    print(f"Model: {MODEL}")
    print(f"Already answered: {already}. To generate this run: {len(todo)}")

    client = Groq(api_key=API_KEY)
    generated, failed, streak = 0, [], 0

    try:
        for i, row in enumerate(todo, 1):
            text, reason = get_answer(client, row)
            if text is None or len(text) < 20:
                failed.append(row["orig_id"])
                streak += 1
                print(f"  ! {row['orig_id']} failed: {reason or 'answer too short'}")
                if streak >= MAX_CONSECUTIVE_FAILURES:
                    raise StopRun(
                        f"{MAX_CONSECUTIVE_FAILURES} failures in a row, stopping. "
                        "Progress is saved. Fix the cause above, then run again."
                    )
            else:
                streak = 0
                row["reference_answer"] = text
                row["source"] = f"{SOURCE_BASE}; answer: LLM-generated ({MODEL})"
                generated += 1
            if i % 10 == 0:
                save(rows, OUT)
                print(f"  {i}/{len(todo)} processed")
            time.sleep(args.delay)
    except StopRun as e:
        print(e)
    except KeyboardInterrupt:
        print("Interrupted by user")
    finally:
        save(rows, OUT)

    total = sum(1 for r in rows if (r["reference_answer"] or "").strip())
    print(f"Generated this run: {generated}. Failed: {len(failed)} {failed}")
    print(f"Total answered: {total} of {len(rows)}. Saved to {OUT.name}")


if __name__ == "__main__":
    main()