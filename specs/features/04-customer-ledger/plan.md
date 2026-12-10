# Customer ledger plan

## Dependencies
- Customer, udhaar, payment, and UI/persistence features are complete.
- Read [client-brief.md](../../../client-brief.md), [mission.md](../../mission.md), [tech.md](../../tech.md), and this feature's `spec.md`, `requirements.md`, and `validation.md` before implementation.

## Files and responsibilities
- `logic.js`: add `getLedger(phone)` as a non-mutating query that derives ordered rows and running balances from `udhaar` and `payments`.
- `index.html` and `ui.js`: add a customer-row ledger action and render the selected customer's identity, current balance, dated entries, and empty state. Do not write ledger rows to localStorage.
- `tests.js`: add ledger-specific checks after the protected T1–T8 tests. Do not alter T1–T8, `tests.html`, or `test-tool.js`.
- `specs/tech.md`: keep the `getLedger(phone)` API and output shape consistent with this contract.

## Implementation steps
1. Combine the selected customer's saved udhaar and payment entries without altering either source array.
2. Sort oldest date first. On equal dates, order udhaar before payment; retain source-array order among same-type entries on that date.
3. Build derived rows with `date`, `particulars`, positive `amount`, and the running `balance` after applying the entry.
4. Return an empty array when no transaction matches the supplied phone. Do not add a separately persisted ledger or mutate transaction data.
5. Add a ledger action for each customer in the UI. Opening it displays only that customer's entries, the current balance, and an empty state when appropriate.
6. Add focused tests after T8 for customer isolation, sorting/tie order, running-balance math, empty history, and non-mutation.
7. Complete the manual checks in `validation.md`; preserve the existing customer, udhaar, payment, and persistence workflows.

## Completion conditions
- CL-1 through CL-11 are satisfied.
- Ledger tests pass without changes to protected T1–T8.
- The displayed final balance agrees with `getBalance(phone)`.
- Ledger viewing does not alter khata or persisted data.
