# Udhaar management

## Purpose
Let the shop owner record credit given to a known customer and keep that customer's balance within the agreed udhaar limit.

## User outcome
The owner selects a customer, enters an udhaar amount and date, and sees the accepted amount included in that customer's balance.

## Scope
- Record udhaar against a known customer's phone number with amount and supplied date.
- Accept only positive whole-rupee amounts.
- Calculate the balance independently for each customer as accepted udhaar minus accepted payments.
- Accept an udhaar that brings the balance exactly to the customer's limit; refuse one that exceeds it.
- Include accepted transactions in saved data so the transaction and balance survive refresh.
- Provide clear refusal feedback without changing data.

Editing or deleting transactions, overdraft, and changing a customer's limit are not included.

## Behavior
1. The owner supplies a customer's phone number, positive whole-rupee amount, and date.
2. The system refuses an unknown customer or invalid amount.
3. Before recording, the system calculates the customer's resulting balance. It accepts if that balance is at or below the customer's limit and refuses if it would be above the limit.
4. On success, the transaction is recorded with its supplied date and only that customer's balance increases.
5. On refusal, no transaction is added, saved data and balances remain unchanged, and the UI presents a clear error.
6. Accepted udhaar is restored with the rest of the khata after refresh.

Dates use the `YYYY-MM-DD` form required by the API in [tech.md](../../tech.md). No additional date validity or range rule is specified by the client brief.

## Rules
- **R2:** Udhaar amounts are whole rupees, more than 0.
- **R3:** Balance is all udhaar minus all payments, calculated separately for each customer.
- **R4:** New udhaar cannot take the balance above the customer's limit; exactly at the limit is allowed.
- **R6:** A refused action changes nothing and produces a clear message.
- **R7:** Data remains available after refresh.

The authoritative rules are in [client-brief.md](../../../client-brief.md).

## Acceptance criteria
- A valid udhaar for a known customer increases only that customer's balance by the accepted amount.
- Amount zero, negative, fractional, or for an unknown customer is refused without changing data.
- Udhaar bringing the balance exactly to the limit is accepted; udhaar taking it above the limit is refused.
- Accepted transaction amount and supplied date are present in `getData()` and survive UI save/restore.
