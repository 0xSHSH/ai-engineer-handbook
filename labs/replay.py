"""Run from the repo root with python labs/replay.py. No model or network."""
from collections import Counter
import re


def bill(calls, prompt, reply, price_in, price_out):
    return calls * (prompt * price_in + reply * price_out) / 1_000_000


def retrieve(question, records, tenant, day):
    """Filter before scoring. Abstain if nothing matches."""
    words = lambda s: set(re.findall(r"\w+", s.casefold()))
    candidates = [
        (len(words(question) & words(body)), start, key)
        for key, owner, start, end, body in records
        if owner == tenant and start <= day < end
    ]
    score, _, key = max(candidates, default=(0, 0, None))
    return key if score else None


def evaluate(rows):
    groups = Counter(group for group, _, _ in rows)
    correct = Counter(group for group, gold, pred in rows if gold == pred)
    return {g: correct[g] / n for g, n in groups.items()}


if __name__ == "__main__":
    docs = [
        ("old", "A", 1, 8, "return window 30 days"),
        ("new", "A", 8, 31, "returns within 14 days"),
        ("private", "B", 1, 31, "return window returns within 90 days"),
    ]
    assert retrieve("return window returns", docs, "A", 8) == "new"
    assert retrieve("return window", docs, "A", 8) is None
    assert retrieve("returns", docs, "C", 8) is None
    print("Retrieval checks passed. Try adding a synonym for return.")
    base = bill(1_000_000, 1000, 200, 2, 5)
    routed = base * 0.2 + bill(800_000, 1000, 200, 0.1, 0.5)
    assert (base, round(routed, 2)) == (3000, 760)
    print(f"Monthly inference   ${base:.2f} → ${routed:.2f}")
    examples = [("common", 1, 1)] * 98 + [("rare", 1, 0)] * 2
    scores = evaluate(examples)
    assert scores == {"common": 1, "rare": 0}
    print("98% overall can hide a complete failure", scores)
