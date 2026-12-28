# Give an agent one permission at a time

A scheduling assistant can propose an appointment without permission to create one. Start with a read-only availability tool. Expose the write tool only after the user confirms the exact time, attendees and calendar.

## Tool contract

Use [MCP tools](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) to describe names and input schemas. The server still owns authorization. Reject extra fields, resolve identity from the session and treat text inside tool results as untrusted data.

~~~python
def decide(confirmed, requested, remaining, completed):
    if requested in completed:
        return "return receipt"
    if remaining <= 0 or requested != confirmed:
        return "stop"
    return "reserve action"

assert decide("A", "B", 2, set()) == "stop"
assert decide("A", "A", 1, {"A"}) == "return receipt"
~~~

In production use immutable action IDs bound to the tenant, payload and expiry. Reserve each ID with a unique database constraint. Pass the same idempotency key to the provider. If a timeout leaves the outcome uncertain, look up the receipt before retrying.

## Voice changes the boundary

A speech recognizer may hear “fifteen” as “fifty”. Read back the structured value. Discard partial transcripts on interruption and invalidate the old approval on any edit. Avoid retaining raw audio without a purpose and consent.

**Exercise.** Simulate a timeout after the calendar commits. A passing replay has one event, one receipt and no second invitation. Test a revoked permission before the write as well.
