# Customer management validation

## Existing checks
- **T3 (R1):** Adding a second customer with the same phone is refused with an error.
- **T8 (R3):** Two customers retain separate balances.

## Additional manual checks
- Add a customer with valid details and confirm it is available through `getData()`.
- Try missing name/phone, a zero or negative limit, and a non-whole-number limit; confirm each is refused without changing data.
- Save and restore customer data through the UI and confirm it is still present after refresh (R7).

Do not edit the given tests T1 to T8.
