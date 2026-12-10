# Udhaar management

## Purpose
Let the shop owner record credit for a known customer while keeping the customer's balance within their agreed limit.

## Scope
- Record udhaar amount and date against the customer's phone number.
- Include accepted udhaar in that customer's balance.
- Refuse invalid amounts and any udhaar that would exceed the customer's limit.

## Rules
- **R2:** Udhaar amounts are whole rupees, more than 0.
- **R3:** Balance is all udhaar minus all payments, calculated separately for each customer.
- **R4:** New udhaar cannot take the balance above the limit; exactly at the limit is allowed.
- **R6:** A refused action changes nothing and produces a clear message.
- **R7:** Data remains available after refresh.

See [client-brief.md](../../../client-brief.md) for the complete numbered rules.
