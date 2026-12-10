# Udhaar management plan

## Dependencies
- Complete customer management first so customer identity, limit, saved data, and `getBalance(phone)` are available.
- Read [client-brief.md](../../../client-brief.md), [tech.md](../../tech.md), and this feature's `spec.md`, `requirements.md`, and `validation.md` before implementation.

## Files and responsibilities
- `logic.js`: implement `addUdhaar(phone, amount, date)` and balance calculation; keep validation and limit enforcement in business logic.
- `index.html` and `ui.js`: provide the udhaar form and customer selection, display clear feedback, refresh the balance view, and persist accepted state when UI integration is scheduled.
- `tests.js`: use existing protected checks T1, T4, T5, T6, and T8; do not edit the given tests.

## Implementation steps
1. Use the canonical saved-data shape from [tech.md](../../tech.md): `customers`, `udhaar`, and `payments` arrays; transaction records contain the customer phone, amount, and date.
2. Validate that the customer exists and the amount is a positive whole number before mutation.
3. Calculate the customer's current balance and resulting balance using only that customer's accepted transactions.
4. Accept when the resulting balance is equal to or below the customer's limit; refuse when it is above the limit.
5. Record the customer association, amount, and supplied date only after all checks pass.
6. Return `{ ok: true }` after recording; for refusal, return `{ ok: false, error: "clear message" }` and leave `getData()` unchanged.
7. Ensure accepted udhaar is returned by `getData()` for UI persistence and restoration.
8. Complete the focused checks in `validation.md` before moving to payment management.

## Completion conditions
- UM-1 through UM-8 are satisfied.
- Existing T1, T4, T5, T6, and T8 pass without changing protected tests.
- Refusals are atomic and accepted dates and amounts survive save/restore.
