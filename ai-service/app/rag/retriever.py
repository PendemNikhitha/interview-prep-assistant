from app.rag.store import get_collection


def _build_where(topic, difficulty, role):
    conditions = []
    if topic:
        conditions.append({"topic": topic.strip().upper()})
    if difficulty:
        conditions.append({"difficulty": difficulty.strip().lower()})
    if role:
        conditions.append({"role": {"$in": [role.strip().lower(), "any"]}})

    if not conditions:
        return None
    if len(conditions) == 1:
        return conditions[0]
    return {"$and": conditions}


def retrieve(query, topic=None, difficulty=None, role=None, n_results=3):
    col = get_collection()
    total = col.count()
    if total == 0:
        return []

    kwargs = {
        "query_texts": [query],
        "n_results": max(1, min(n_results, total)),
    }
    where = _build_where(topic, difficulty, role)
    if where:
        kwargs["where"] = where

    res = col.query(**kwargs)

    items = []
    for meta, dist in zip(res["metadatas"][0], res["distances"][0]):
        items.append(
            {
                "topic": meta["topic"],
                "subtopic": meta["subtopic"],
                "difficulty": meta["difficulty"],
                "role": meta["role"],
                "question": meta["question"],
                "reference_answer": meta["reference_answer"],
                "source": meta["source"],
                "score": round(1 - dist, 3),
            }
        )
    return items


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument("query")
    parser.add_argument("--topic")
    parser.add_argument("--difficulty")
    parser.add_argument("--role")
    parser.add_argument("-n", type=int, default=3)
    args = parser.parse_args()

    results = retrieve(args.query, args.topic, args.difficulty, args.role, args.n)
    if not results:
        print("No results")
    for r in results:
        print(f"[{r['score']:.2f}] {r['topic']}/{r['difficulty']}: {r['question']}")