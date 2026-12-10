# Customer management plan

## Dependencies
- Read [client-brief.md](../../../client-brief.md), [tech.md](../../tech.md), and this feature's `spec.md`, `requirements.md`, and `validation.md` before implementation.
- No other feature is required to create a customer. Udhaar and payment features depend on customer identity and initialization.

## Files and responsibilities
- `logic.js`: initialize customer data from optional `savedData`; implement `addCustomer({ name, phone, limit })`, `getData()`, and the customer data needed for balance lookup.
- `index.html` and `ui.js`: provide the customer form, show the customer list and balances, display success/refusal feedback, and persist accepted state via `localStorage` when UI integration is scheduled.
- `tests.js`: use the existing protected T3 and T8 checks; do not edit the given tests.

## Implementation steps
1. Confirm or define the customer representation using the existing `getData()` contract; preserve the name, phone, and limit.
2. Initialize the customer collection safely from the optional saved data in `createKhata(savedData)`.
3. Validate required name and phone values and a positive whole-number limit before changing state.
4. Reject a duplicate phone number and return a clear error. Do not normalize phone values beyond the agreed requirements.
5. On success, add the customer once and return `{ ok: true }`; on any refusal, return `{ ok: false, error: "clear message" }` without modifying data.
6. Ensure `getData()` exposes customer data needed for save/restore and later balance calculation.
7. In the UI integration task, render all customers with their current balances and save only accepted changes.
8. Complete the focused checks in `validation.md` before moving to udhaar management.

## Completion conditions
- CM-1 through CM-7 are satisfied.
- Existing T3 and T8 pass without changes to the protected tests once their required business-logic APIs are implemented; T8 also depends on udhaar management.
- All customer validation checks pass and no unrelated files or features are changed.
