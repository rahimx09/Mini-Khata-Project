# Payment management requirements

## Functional requirements
- **PM-1 (R2):** `addPayment(phone, amount, date)` accepts only a known customer and an amount that is a whole number greater than 0.
- **PM-2 (R3):** An accepted payment decreases only the balance associated with the supplied customer phone.
- **PM-3 (R3):** Calculate balance as the sum of that customer's accepted udhaar minus the sum of that customer's accepted payments.
- **PM-4 (R5):** Refuse a payment greater than the customer's current balance.
- **PM-5 (R5):** Accept a payment equal to the customer's current balance, resulting in a zero balance.
- **PM-6 (R6):** Every refused payment returns `{ ok: false, error: "clear message" }` and leaves transactions, balances, and saved data unchanged.
- **PM-7 (R7):** `getData()` includes accepted payments and their supplied dates so the UI can restore them after refresh.
- **PM-8:** Preserve the supplied `YYYY-MM-DD` date on accepted transactions. Do not impose date range or calendar validation rules beyond the existing API contract unless the client agrees to them.

## Constraints
- Preserve the API and return shape in [tech.md](../../tech.md).
- Business-rule validation and payment/balance enforcement belong in `logic.js`; persistence belongs in `ui.js`.
- The customer must exist before a payment can be accepted.

The client brief is authoritative if wording differs.
