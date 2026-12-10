# Customer management requirements

## Functional requirements
- **CM-1 (R1):** `addCustomer({ name, phone, limit })` accepts a customer only when the name and phone are present and the limit is a whole number greater than 0.
- **CM-2 (R1):** Refuse a customer whose phone number is already assigned to another customer.
- **CM-3 (R6):** Every refused addition returns `{ ok: false, error: "clear message" }` and leaves all khata data unchanged.
- **CM-4 (R3):** A customer has a stable phone-number identity that allows transactions and a balance to be associated with that customer independently of other customers.
- **CM-5 (R7):** `getData()` includes the customer information required to restore the customer after refresh.
- **CM-6 (R3):** The application customer view shows every saved customer and that customer's current balance.
- **CM-7:** A newly added customer has no transactions and a balance of zero.

## Constraints
- Preserve the required API and return shape in [tech.md](../../tech.md).
- Do not add phone-number normalization or name/phone formatting rules; the client brief does not define them.
- Customer creation must not change existing customer records, transactions, or balances.

The client brief is authoritative if wording differs.
