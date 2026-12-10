# Customer ledger

## Purpose
Give the shop owner a read-only, per-customer history of accepted udhaar and payments, with the outstanding balance shown after each transaction.

## User outcome
From a customer in the balance list, the owner can open that customer's ledger and review the dated transactions and how each one changed the balance.

## Scope
- Open a ledger for one existing customer from the customer list.
- Show one row per accepted transaction with these columns: **Date**, **Particulars**, **Amount**, and **Balance**.
- Use `Udhaar` or `Payment` as the particulars value. Show the transaction amount as a positive number; the particulars indicate whether it increases or decreases the balance.
- Calculate a running balance starting at zero: add udhaar amounts and subtract payment amounts.
- Show entries oldest-date-first. For transactions on the same date, show udhaar before payments. Within each transaction type, preserve its order in the saved transaction array.
- Show the selected customer's identity and current balance with the ledger.
- Derive the history from existing transaction data; do not save a separate ledger or change customer/transaction records.

The ledger is view-only. Editing or deleting transactions, print/export, and combining multiple customers into one ledger are not included.

## Behavior
1. The owner activates the ledger action for a customer.
2. The system retrieves accepted udhaar and payments associated with that customer's phone.
3. Entries are ordered by date, then by the agreed same-date rule, and each row shows the balance after that transaction.
4. The last row's balance equals the customer's current balance from `getBalance(phone)`. A customer with no transactions has a zero current balance and an empty-history state.
5. Viewing or changing the selected ledger does not alter or persist application data.

## Rules and related features
- **R3:** Balances are calculated independently for each customer from udhaar minus payments.
- **R7:** The source transactions remain available after refresh, so the derived ledger can be rebuilt.
- **CL-1–CL-11:** Ledger-specific display and derived-balance requirements are in [requirements.md](./requirements.md).

The authoritative numbered business rules remain in [client-brief.md](../../../client-brief.md). The API and transaction data shape are in [tech.md](../../tech.md).

## Acceptance criteria
- The selected customer's ledger contains all and only their accepted transactions.
- Each row displays date, transaction type, positive amount, and the correct running balance after that entry.
- Dates are ascending; same-date udhaar precedes payment, and entries within a type retain saved-array order.
- The final ledger balance matches `getBalance(phone)`; an empty ledger shows zero.
- Opening or viewing a ledger leaves `getData()` and persisted data unchanged.
- Refreshing and reopening the ledger produces the same entries and balances.
