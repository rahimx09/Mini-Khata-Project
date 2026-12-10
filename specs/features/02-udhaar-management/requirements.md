# Udhaar management requirements

## Functional requirements
- **UM-1 (R2):** `addUdhaar(phone, amount, date)` accepts only a known customer and an amount that is a whole number greater than 0.
- **UM-2 (R3):** Accepted udhaar increases only the balance associated with the supplied customer phone.
- **UM-3 (R3):** Calculate balance as the sum of that customer's accepted udhaar minus the sum of that customer's accepted payments.
- **UM-4 (R4):** Accept udhaar when the resulting balance is exactly equal to the customer's limit.
- **UM-5 (R4):** Refuse udhaar when the resulting balance would exceed the customer's limit.
- **UM-6 (R6):** Every refused udhaar returns `{ ok: false, error: "clear message" }` and leaves transactions, balances, and saved data unchanged.
- **UM-7 (R7):** `getData()` includes accepted udhaar and its supplied date so the UI can restore it after refresh.
- **UM-8:** Preserve the supplied `YYYY-MM-DD` date on accepted transactions. Do not impose date range or calendar validation rules beyond the existing API contract unless the client agrees to them.

## Constraints
- Preserve the API and return shape in [tech.md](../../tech.md).
- Business-rule validation and balance/limit enforcement belong in `logic.js`; persistence belongs in `ui.js`.
- The customer must exist before a transaction can be accepted.

The client brief is authoritative if wording differs.
