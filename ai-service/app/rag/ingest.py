import csv
import hashlib
import sys

from app.rag.store import get_collection

REQUIRED = [
    "topic",
    "subtopic",
    "difficulty",
    "role",
    "question",
    "reference_answer",
    "source",
]


def make_id(question: str) -> str:
    return hashlib.sha1(question.strip().lower().encode("utf-8")).hexdigest()[:16]


def ingest(csv_path: str) -> None:
    ids, docs, metas, seen = [], [], [], set()
    skipped = 0

    with open(csv_path, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        missing = [c for c in REQUIRED if c not in (reader.fieldnames or [])]
        if missing:
            raise ValueError(f"CSV is missing columns: {missing}")

        for row in reader:
            q = (row["question"] or "").strip()
            a = (row["reference_answer"] or "").strip()
            qid = make_id(q)
            if not q or not a or qid in seen:
                skipped += 1
                continue
            seen.add(qid)

            ids.append(qid)
            docs.append(f"Question: {q}\nAnswer: {a}")
            metas.append(
                {
                    "topic": (row["topic"] or "").strip(),
                    "subtopic": (row["subtopic"] or "").strip(),
                    "difficulty": (row["difficulty"] or "").strip().lower(),
                    "role": (row["role"] or "").strip().lower(),
                    "source": (row["source"] or "").strip(),
                    "question": q,
                    "reference_answer": a,
                }
            )

    if not ids:
        raise ValueError("No valid rows found to ingest")

    col = get_collection()
    col.upsert(ids=ids, documents=docs, metadatas=metas)
    print(f"Ingested {len(ids)} questions, skipped {skipped}. Total in store: {col.count()}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python -m app.rag.ingest <path-to-csv>")
        sys.exit(1)
    ingest(sys.argv[1])