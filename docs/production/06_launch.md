# Ship a document assistant in seven sessions

Use one public handbook and one task. Given a question, return a short excerpt with a link or explicitly abstain. Start with the [₹500 brief](02_budget.md).

| Session | Deliverable | Acceptance check |
| --- | --- | --- |
| 1 | One-page scope | Name the person who approves policy changes |
| 2 | Twenty examples | Include missing answers and contradictory revisions |
| 3 | Search baseline | Log source IDs and measure recall at three |
| 4 | Optional generation | Reject any invented citation |
| 5 | Staging build | Remove the network and test the fallback |
| 6 | Release review | Restore yesterday’s index and rerun all examples |
| 7 | Handoff | Owner adds a policy and exports results |

## Multimodal extension

For scanned tables, preserve page numbers, cell positions and OCR confidence. A correct amount from the wrong row is still wrong. Create a two-row fixture where the same product appears with two effective dates. Require a page reference and the applicable row. Offer manual review when confidence is low. Never silently rewrite totals.

## Portfolio evidence

Publish synthetic inputs, the baseline, one failed approach and a tiny reproducible test. Show a monthly bill at two traffic levels and a trace with content removed. Avoid claiming improvement until you have repeated the test against a frozen baseline.
