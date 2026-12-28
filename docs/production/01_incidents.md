# Failure museum — When a plausible answer becomes a promise

## A refund policy that never existed

In [Moffatt v Air Canada, 2024 BCCRT 149](https://www.canlii.org/en/bc/bccrt/doc/2024/2024bccrt149/2024bccrt149.html), a chatbot told a customer that they could request a bereavement fare retroactively. The published policy said otherwise. Follow the record in paragraphs 6–12 and the tribunal’s reasoning in paragraphs 27–33. The decision documents the conflicting advice. It does not reveal the airline’s retrieval architecture.

**Reproduction exercise.** Write two synthetic policies with disjoint effective dates. Ask the same question one minute before and after the boundary. A valid answer must cite the correct policy version, or escalate if the purchase timestamp is missing. Use a test clock so the result remains reproducible next year.

| Observation | Possible cause | Next check |
| --- | --- | --- |
| Wrong version retrieved | Stale index | Compare index and source revision |
| Correct evidence, wrong answer | Unsupported synthesis | Require a quote and verify the amount in code |
| Old answer after rollback | Reply cache | Check whether the policy revision participates in cache identity |

Never log raw customer transcripts by default. Trace request IDs, policy versions and outcome codes with short retention. Stop automated refund promises while the incident is open.

## A summary that changed the news

In January 2025 Apple paused notification summaries for news and entertainment after reports of inaccurate summaries. See the [BBC report](https://www.bbc.com/news/articles/cq5ggew08eyo). A summary can introduce a claim even when every input is authentic.

**Practice fixture.** Feed a summarizer two updates. “Train 6 may be cancelled” followed by “Train 6 will depart at 18:30.” Reject a summary that still says cancelled. Test negation, dates and named entities separately. Show the source headline when checks fail. Compare the number of unsupported claims per 100 updates before and after the change.

## Submit a case

Separate public evidence from your hypothesis. Include a primary source when possible, one synthetic input, an observable failure and a rollback condition. Remove personal data, credentials and private logs.
