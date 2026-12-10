# Payment management

## Purpose
Let the shop owner record a customer's payment and reduce the balance by the accepted amount.

## Scope
- Record payment amount and date against the customer's phone number.
- Reduce only that customer's balance.
- Refuse invalid amounts and payments greater than the current balance.

## Rules
- **R2:** Payment amounts are whole rupees, more than 0.
- **R3:** Balance is all udhaar minus all payments, calculated separately for each customer.
- **R5:** A payment cannot be more than the balance.
- **R6:** A refused action changes nothing and produces a clear message.
- **R7:** Data remains available after refresh.

See [client-brief.md](../../../client-brief.md) for the complete numbered rules.
