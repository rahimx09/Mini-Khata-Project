# Customer ledger validation

## Automated checks
Run the existing protected T1–T8 suite to confirm existing behavior remains unchanged. Add these ledger-specific checks after T8 in `tests.js`:
- **T9 (R3):** A customer's ledger includes their accepted udhaar and payments and excludes another customer's entries.
- **T10:** Ledger entries sort by date ascending; same-date udhaar appears before payments, preserving same-type source order.
- **T11 (R3):** Each row's running balance adds udhaar and subtracts payments; the final balance equals `getBalance(phone)`.
- **T12:** A customer with no transactions has an empty ledger and zero current balance.
- **T13 (R6, R7):** Calling `getLedger` does not mutate `getData()`; querying another customer does not alter either ledger.

Do not edit the given T1–T8 tests, `tests.html`, or `test-tool.js`.

## Focused manual checks
1. Create two customers with distinct transactions. Open the first customer's ledger and confirm it contains no entries from the second customer.
2. Confirm the ledger columns are Date, Particulars, Amount, and Balance. Udhaar and Payment are clearly distinguished; amounts are positive and balances reflect the change after each row.
3. Use transactions on multiple dates and the same date. Confirm oldest dates appear first, with same-date udhaar before payments and same-type entries in saved-array order.
4. Confirm the final displayed balance matches the selected customer's balance in the customer list.
5. Open a customer with no transactions. Confirm the empty-history state and zero balance.
6. Switch between customers and confirm the ledger updates to the selected customer without changing any transaction.
7. Record or snapshot `getData()` and localStorage before viewing; confirm both remain unchanged after opening and switching ledgers.
8. Refresh and reopen a customer's ledger. Confirm the same transactions, ordering, and running balances are shown.

## Pass conditions
- The ledger-specific automated checks pass and protected T1–T8 remain green.
- Displayed ledger rows match the source transaction data and agreed ordering.
- Every running balance is correct and the final balance equals `getBalance(phone)`.
- Viewing the ledger is read-only and the history is correctly rebuilt after refresh.
