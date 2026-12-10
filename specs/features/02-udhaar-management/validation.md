# Udhaar management validation

## Existing checks
- **T1 (R3):** Udhaar increases the balance by the accepted amount.
- **T4 (R2, R6):** Zero and negative amounts are refused and the balance is unchanged.
- **T5 (R4):** Udhaar exactly up to the limit is accepted.
- **T6 (R4, R6):** Udhaar one rupee over the limit is refused without changing the balance.
- **T8 (R3):** Udhaar for one customer does not change another customer's balance.

## Additional manual checks
- Try a fractional amount and an unknown phone; confirm refusal leaves data unchanged.
- Confirm accepted transactions retain their supplied date.
- Save and restore data through the UI and verify accepted udhaar is present after refresh (R7).

Do not edit the given tests T1 to T8.
