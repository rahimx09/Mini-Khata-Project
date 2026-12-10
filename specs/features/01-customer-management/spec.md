# Customer management

## Purpose
Let the shop owner create and identify customers so udhaar, payments, and balances can be associated with the correct person.

## User outcome
The owner can add a customer with a name, phone number, and udhaar limit, then find that customer in the customer list with their own balance.

## Scope
- Add and retain customer name, phone number, and udhaar limit.
- Require a name, phone number, and positive whole-rupee limit.
- Reject a phone number that is already assigned to a customer.
- Keep each customer's identity available to the transaction and balance features.
- Include customer data in saved application data so it can be restored after refresh.
- Show every saved customer and their balance in the application view.

Editing or deleting customers, customer search, and phone-number formatting or normalization rules are not included.

## Behavior
1. The owner submits a customer's name, phone number, and limit.
2. The system accepts the customer only if all required values are present, the limit is a whole number above zero, and the phone number is not already in use.
3. On success, the new customer is included in the customer list and saved data; their initial balance is zero.
4. On refusal, the system returns a clear error, leaves customer data unchanged, and the UI presents that error.
5. Customer data is restored when the application is reloaded.

The client brief does not define phone-number normalization or additional name/phone format rules. Do not invent them.

## Rules
- **R1:** A customer needs a name, a phone number, and a udhaar limit in whole rupees above 0. Two customers cannot have the same phone number.
- **R3:** Each customer's balance is separate from other customers' balances.
- **R6:** A refused operation changes nothing and the page shows a clear message.
- **R7:** Data is still available after refreshing the page.

The authoritative rules are in [client-brief.md](../../../client-brief.md). The business-logic API and storage boundary are in [tech.md](../../tech.md).

## Acceptance criteria
- A valid customer is accepted and represented in `getData()`.
- A newly added customer has a balance of zero.
- Missing required values, a non-positive or fractional limit, and a duplicate phone are refused without changing data.
- Adding a customer does not change any existing customer's balance.
- Customer information remains available after save, refresh, and restore.
