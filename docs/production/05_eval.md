# Decide whether to fine-tune

Keep a frozen evaluation file with input, expected behavior, slice and source revision. Split by customer or document family before creating training examples. Near-duplicate questions across splits can inflate the score.

## Run a controlled comparison

| Failure | First experiment | What would change your mind? |
| --- | --- | --- |
| Old policy quoted | Refresh retrieval | Current passage was already present |
| Wrong format | Schema validation and retries | Persistent errors on unfamiliar layouts |
| Wrong tone | Few-shot examples | Examples use too much context at volume |

If fine-tuning is justified, train on reviewed demonstrations and keep a separate validation set for tuning decisions. Compare the final candidate once against the hidden test set. Include serving and retraining costs. Read the [LoRA paper](https://arxiv.org/abs/2106.09685) for the low-rank update method.

## The local option

For an 8-billion-parameter model, four bits per parameter means roughly 4 GB of raw weights. Quantization metadata, runtime buffers and the attention cache need additional memory. Measure resident memory at your longest expected prompt. Use [Ollama’s local API](https://docs.ollama.com/api/introduction) with a downloaded model and compare cold and warm runs separately.

## Deploy with a stop rule

Record model revision, prompt revision, token counts, latency and outcome codes. Shadow only consented inputs. Run a small canary, compare equivalent traffic slices and roll back on any confirmed cross-user disclosure. Keep the previous model and index revision compatible until rollback is tested.

**Interview drill.** A system gets 98 easy items right and two rare items wrong. Its micro accuracy is 98%, while mean accuracy across the two groups is 50%. Two rare items are too few to estimate future performance precisely. Collect more before expanding the canary.
