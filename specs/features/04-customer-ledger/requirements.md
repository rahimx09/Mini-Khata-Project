# Customer ledger requirements

## Functional requirements
- **CL-1 (R3):** The owner can open a ledger for one customer from the customer list.
- **CL-2 (R3):** `getLedger(phone)` returns entries only for the supplied customer's accepted udhaar and payments.
- **CL-3:** Each returned/displayed entry has `date`, `particulars`, `amount`, and `balance` fields. `particulars` is exactly `Udhaar` or `Payment`.
- **CL-4 (R3):** Order entries by date ascending.
- **CL-5:** When entries share a date, list udhaar before payments. Preserve the existing array order within each type for entries on the same date.
- **CL-6 (R3):** Start the running balance at zero. For an udhaar entry, add its amount; for a payment entry, subtract its amount. `balance` is the result after applying that entry.
- **CL-7:** Return `amount` as a positive whole-rupee value for either transaction type; use `particulars` to distinguish credit from payment.
- **CL-8 (R3):** For a customer with transactions, the last entry's balance equals `getBalance(phone)`. A customer with no transactions has an empty ledger and current balance zero.
- **CL-9:** The UI identifies the selected customer and displays their current balance with the ledger.
- **CL-10 (R7):** Ledger viewing is read-only. Calling `getLedger` or switching the selected customer does not change `getData()` or localStorage.
- **CL-11:** The ledger is derived from the existing `udhaar` and `payments` arrays. Do not add a separately persisted ledger collection.

## API contract
`getLedger(phone)` returns an array of `{ date, particulars, amount, balance }` objects. For a phone with no matching entries, return an empty array. The function must not mutate returned source transactions or khata state.

## Constraints
- Preserve the required API and transaction data shape in [tech.md](../../tech.md).
- Do not change R1–R7, accepted transaction behavior, or protected T1–T8.
- Do not add transaction editing, deletion, print/export, or multi-customer ledger behavior.
