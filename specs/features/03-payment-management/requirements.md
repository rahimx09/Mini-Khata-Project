# Payment management requirements

- **PM-1 (R2):** Accept only positive whole-rupee amounts.
- **PM-2 (R3):** An accepted payment decreases only the matching customer's balance.
- **PM-3 (R5):** Refuse a payment greater than the customer's current balance.
- **PM-4 (R6):** On refusal, return a clear error and leave the balance and saved data unchanged.
- **PM-5 (R7):** Accepted payments are included in saved data for restoration after refresh.

The client brief is authoritative if wording differs.
