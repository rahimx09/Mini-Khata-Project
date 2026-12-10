# Customer management validation

## Automated checks
Run the existing browser test harness (`tests.html`) after the complete business-logic API is implemented. The checks relevant to this feature are:
- **T3 (R1):** A second customer with the same phone number is refused.
- **T8 (R3):** Two customers retain separate balances. This check also requires udhaar management.

Do not edit T1–T8 in `tests.js`.

If the test harness cannot run an individual test, defer running the protected suite until customer, udhaar, and payment business logic are all implemented.

## Focused logic checks
1. Add a customer with a name, phone, and positive whole-rupee limit. Confirm success, presence in `getData()`, and a zero balance.
2. Try a missing name, missing phone, zero limit, negative limit, and fractional limit. For each, confirm a clear refusal and unchanged data.
3. Try a duplicate phone. Confirm refusal and unchanged customer count and records.
4. Add a different customer and confirm existing customer information and balances are unchanged.

## UI integration checks
Run these after the UI and persistence task in the roadmap:
1. Confirm every saved customer appears in the customer list with their current balance.
2. Save, refresh, and restore through the UI. Confirm all customer fields and balances remain available.

## Pass conditions
- The automated checks pass.
- Every invalid addition leaves the complete saved data unchanged.
- Valid customer data is available through `getData()`. Complete the UI integration checks when the UI is implemented.
