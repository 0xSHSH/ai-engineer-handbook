# Ship a campus FAQ for less than ₹500

Build an answer finder for five campus policies. Use a laptop you already have and a static site. The first version returns a matching paragraph with its source. No generative model is required.

## Day one

1. Get permission to reuse the policies. Keep a revision, effective date, heading and canonical URL for each paragraph.
2. Write 20 questions before indexing. Include five that must be refused and three with alternate spellings.
3. Run [replay.py](../../labs/replay.py). Replace the synthetic records with public examples and restrict matches to the current date. The toy matcher counts shared words. One shared word is weak evidence.
4. Score the first matching paragraph by hand. Track false answers on the five unsupported questions separately. Show search results instead of a confident answer on low overlap.

## Spending envelope

Reserve ₹100 for unexpected costs. With a hypothetical ₹0.04 per generated answer you have ₹400 / ₹0.04 = 10,000 calls. This excludes hardware, taxes and labour. Use your own invoice rates and include failed calls. The static retrieval path can operate without that budget.

If adding paid generation, keep credentials on the server. Reserve the maximum request cost atomically before calling the provider, reconcile against actual usage and fall back to retrieval when funds run out. A browser counter cannot enforce the limit.

## First freelance handoff

Agree on acceptance criteria before quoting. Deliver the test set, update instructions, monthly spend ceiling, deletion policy and an export of approved content. Ask the owner to update one policy unaided. If they cannot, the handoff is incomplete.

**Exercise.** At ₹0.06 per answer the same envelope buys 6,666 complete calls. How many users can ask four questions each? 1,666, with two calls left over.
