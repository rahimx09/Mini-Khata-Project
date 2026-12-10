# Payment management validation

## Existing checks
- **T2 (R3):** A payment reduces the balance by the accepted amount.
- **T7 (R5):** A payment greater than the balance is refused and the balance stays unchanged.

## Additional manual checks
- Try zero, negative, fractional, and unknown-customer payments; confirm refusal and unchanged data.
- Confirm accepted payments retain their supplied date and affect only the matching customer.
- Save and restore data through the UI and verify accepted payments are present after refresh (R7).

Do not edit the given tests T1 to T8.
