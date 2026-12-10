# Payment management validation

## Automated checks
Run the existing browser test harness (`tests.html`) after the complete business-logic API is implemented:
- **T2 (R3):** A payment reduces the balance by the accepted amount.
- **T7 (R5):** A payment greater than the balance is refused and the balance stays unchanged.

Do not edit T1–T8 in `tests.js`.

If the test harness cannot run an individual test, defer running the protected suite until customer, udhaar, and payment business logic are all implemented.

## Focused logic checks
1. Record a valid payment for a known customer. Confirm success, the supplied date in `getData()`, and the correct balance decrease.
2. Try zero, negative, fractional, unknown-customer, and greater-than-balance payments. Confirm a clear refusal and unchanged saved data and balance for each.
3. Pay the exact current balance and confirm acceptance and a resulting zero balance.
4. Record a payment for one of two customers and confirm the other customer's balance is unchanged.

## UI integration checks
Run these after the UI and persistence task in the roadmap:
1. Save, refresh, and restore through the UI. Confirm accepted payment details and calculated balances remain correct.
2. Confirm a refused payment displays a clear message and is not persisted.

## Pass conditions
- The automated checks pass.
- Payment equal to balance is accepted; payment greater than balance is refused.
- Refused operations leave transaction and balance state unchanged.
- Accepted transaction details and resulting balances are available through `getData()`; complete the UI integration checks when the UI is implemented.
