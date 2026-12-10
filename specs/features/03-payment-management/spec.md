# Payment management

## Purpose
Let the shop owner record money received from a known customer and reduce only that customer's outstanding balance.

## User outcome
The owner selects a customer, enters a payment amount and date, and sees the accepted payment reflected in that customer's balance.

## Scope
- Record a payment against a known customer's phone number with amount and supplied date.
- Accept only positive whole-rupee amounts.
- Refuse a payment greater than the customer's current balance; a payment equal to the balance is allowed.
- Subtract accepted payments from only the matching customer's balance.
- Include accepted payments in saved data so they and the resulting balance survive refresh.
- Provide clear refusal feedback without changing data.

Editing or deleting transactions, refunds, and payment processing are not included.

## Behavior
1. The owner supplies a customer's phone number, positive whole-rupee amount, and date.
2. The system refuses an unknown customer or invalid amount.
3. The system refuses a payment greater than the customer's current balance and accepts a payment equal to that balance.
4. On success, the payment is recorded with its supplied date and only that customer's balance decreases.
5. On refusal, no payment is added, saved data and balances remain unchanged, and the UI presents a clear error.
6. Accepted payments are restored with the rest of the khata after refresh.

Dates use the `YYYY-MM-DD` form required by the API in [tech.md](../../tech.md). No additional date validity or range rule is specified by the client brief.

## Rules
- **R2:** Payment amounts are whole rupees, more than 0.
- **R3:** Balance is all udhaar minus all payments, calculated separately for each customer.
- **R5:** A payment cannot be more than the balance.
- **R6:** A refused action changes nothing and produces a clear message.
- **R7:** Data remains available after refresh.

The authoritative rules are in [client-brief.md](../../../client-brief.md).

## Acceptance criteria
- A valid payment for a known customer reduces only that customer's balance by the accepted amount.
- A payment equal to the balance is accepted and results in zero balance.
- Zero, negative, fractional, unknown-customer, and over-balance payments are refused without changing data.
- Accepted payment amount and supplied date are present in `getData()` and survive UI save/restore.
