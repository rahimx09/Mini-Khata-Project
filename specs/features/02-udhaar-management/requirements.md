# Udhaar management requirements

- **UM-1 (R2):** Accept only positive whole-rupee amounts.
- **UM-2 (R3):** Accepted udhaar increases only the matching customer's balance.
- **UM-3 (R4):** Accept udhaar that results in a balance exactly equal to the customer's limit.
- **UM-4 (R4):** Refuse udhaar that would make the balance exceed the customer's limit.
- **UM-5 (R6):** On refusal, return a clear error and leave the balance and saved data unchanged.
- **UM-6 (R7):** Accepted udhaar is included in saved data for restoration after refresh.

The client brief is authoritative if wording differs.
