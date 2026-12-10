# Udhaar management validation

## Automated checks
Run the existing browser test harness (`tests.html`) after the complete business-logic API is implemented:
- **T1 (R3):** Udhaar increases the balance by the accepted amount.
- **T4 (R2, R6):** Zero and negative amounts are refused and the balance is unchanged.
- **T5 (R4):** Udhaar that brings the balance exactly to the limit is accepted.
- **T6 (R4, R6):** Udhaar one rupee over the limit is refused and the balance is unchanged.
- **T8 (R3):** Two customers have separate balances.

Do not edit T1–T8 in `tests.js`.

If the test harness cannot run an individual test, defer running the protected suite until customer, udhaar, and payment business logic are all implemented.

## Focused logic checks
1. Record a valid udhaar for a known customer. Confirm success, the supplied date in `getData()`, and the correct balance increase.
2. Try zero, negative, fractional, and unknown-customer udhaar, plus a date that does not use `YYYY-MM-DD`. Confirm a clear refusal and unchanged data before and after each refusal.
3. Bring the balance exactly to the limit and confirm acceptance; then try one rupee beyond the limit and confirm refusal with no change.
4. Record udhaar for one of two customers and confirm the other customer's balance is unchanged.

## UI integration checks
Run these after the UI and persistence task in the roadmap:
1. Save, refresh, and restore through the UI. Confirm accepted udhaar and calculated balances remain correct.
2. Confirm a refused udhaar displays a clear message and is not persisted.

## Pass conditions
- The automated checks pass.
- Limit boundary behavior matches R4 exactly.
- Refused operations leave transaction and balance state unchanged.
- Accepted transaction details and resulting balances are available through `getData()`; complete the UI integration checks when the UI is implemented.
