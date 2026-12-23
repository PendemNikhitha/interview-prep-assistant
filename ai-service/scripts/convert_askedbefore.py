import csv
from collections import Counter
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parents[1] / "data" / "questions"
SRC = DATA_DIR / "askedbefore_cs_interview_questions.csv"
OUT = DATA_DIR / "askedbefore_converted.csv"

TOPIC_MAP = {
    "DSA": "DSA",
    "Operating Systems": "OS",
    "DBMS & SQL": "DBMS",
    "Computer Networks": "CN",
    "OOP": "OOP",
    "System Design": "SYSTEM_DESIGN",
    "Machine Learning": "ML",
    "Statistics & Analytics": "STATISTICS",
    "Behavioral / HR": "HR",
    "Programming Fundamentals": "PROGRAMMING",
    "Cloud & Security": "CLOUD_SECURITY",
}

SOURCE = "AskedBefore (CC BY 4.0)"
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


def main():
    kept, dropped, rows = Counter(), Counter(), []

    with open(SRC, newline="", encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            subject = r["subject"].strip()
            topic = TOPIC_MAP.get(subject)
            question = r["question"].strip()

            if topic is None:
                dropped[subject] += 1
                continue
            if not question:
                continue

            kept[topic] += 1
            rows.append(
                {
                    "orig_id": r["id"].strip(),
                    "topic": topic,
                    "subtopic": "",
                    "difficulty": r["difficulty"].strip().lower(),
                    "role": "any",
                    "question": question,
                    "reference_answer": "",
                    "source": SOURCE,
                }
            )

    with open(OUT, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(rows)

    print(f"Wrote {len(rows)} rows to {OUT.name}")
    print("Kept per topic:", dict(kept))
    print("Dropped per subject:", dict(dropped))


if __name__ == "__main__":
    main()