# Inside retrieval — Trace a wrong answer

[GitHub’s account of Copilot Chat](https://github.blog/ai-and-ml/generative-ai/what-is-retrieval-augmented-generation-and-what-does-it-do-for-generative-ai/) describes grounding model responses in retrieved information. The design below is a teaching example. It makes no claim about private implementation details.

## The experiment

Take the query “return window returns” in [the lab](../../labs/replay.py). On day 8 the old paragraph scores two terms, the active paragraph scores one and another customer’s document scores three. Rank globally and the winner belongs to the wrong customer. Filter access and effective dates first.

~~~python
# Wrong for a shared index
winner = rank(all_records, query)[0]

# Safer pattern. Apply the same checks when hydrating citations.
allowed = scope(records, authenticated_subject, effective_time)
matches = rank(allowed, query)
winner = matches[0] if matches else None
~~~

These are interface sketches. The lab contains the runnable implementation. In a real database enforce access in the query and storage layer, including vector lookup. Cache by authenticated scope, permissions revision, index revision, question and model version.

## Compare three systems

Freeze 30 questions, grade document IDs and split by topic before tuning. Compare keyword search, vector search and reciprocal rank fusion. A document ranked 1 and 4 gets 1/61 + 1/64 when the smoothing constant is 60. Missing ranks contribute zero. That constant is a tunable choice.

Track recall at five, unsupported-answer rate, p95 latency and spend. A higher recall with worse unsupported-answer rate is a reason to inspect the generator. It is not sufficient evidence to ship.

**Next test.** Try “return window” on day 8. The lab abstains. Add a controlled synonym map for return and returns, then test that a new question about window repairs still abstains. Keep the counterexample in the suite.
