# Payment management plan

## Dependencies
- Complete customer management and udhaar management first so customer identity and balance calculation are available.
- Read [client-brief.md](../../../client-brief.md), [tech.md](../../tech.md), and this feature's `spec.md`, `requirements.md`, and `validation.md` before implementation.

## Files and responsibilities
- `logic.js`: implement `addPayment(phone, amount, date)` and update the balance from accepted transactions.
- `index.html` and `ui.js`: provide the payment form and customer selection, display clear feedback, refresh the balance view, and persist accepted state when UI integration is scheduled.
- `tests.js`: use existing protected checks T2 and T7; do not edit the given tests.

## Implementation steps
1. Use the customer and transaction representation established by customer and udhaar management.
2. Validate that the customer exists and the amount is a positive whole number before mutation.
3. Calculate the customer's current balance using only that customer's accepted transactions.
4. Refuse when the payment is greater than the current balance; allow payment equal to the current balance.
5. Record the customer association, amount, and supplied date only after all checks pass.
6. Return `{ ok: true }` after recording; for refusal, return `{ ok: false, error: "clear message" }` and leave `getData()` unchanged.
7. Ensure accepted payments are returned by `getData()` for UI persistence and restoration.
8. Complete the focused checks in `validation.md` before integrated UI verification.

## Completion conditions
- PM-1 through PM-8 are satisfied.
- Existing T2 and T7 pass without changing protected tests.
- A full-balance payment is accepted; a greater payment is refused atomically.
- Accepted payment details and balances survive save/restore.
