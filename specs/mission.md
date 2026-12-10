# Mission: Mini Khata

## Problem
A small shop owner in Karachi tracks customer credit (udhaar) in a paper ledger and can make mistakes when calculating what each person owes. The owner needs a simple, dependable page to record customer credit and payments and see each customer's current balance.

## Goal
Replace the paper-ledger calculation with a browser-based khata that:
- Keeps customer details and their individual credit limits.
- Records udhaar and payments against the correct customer.
- Shows every customer and the amount that customer currently owes.
- Shows a selected customer's dated udhaar and payment history with a running balance after each entry.
- Preserves accepted data when the page is refreshed.

## Intended user
A small shop owner who needs a straightforward record of customer credit and payments. The first client context is a shop in Karachi; the interface and data rules should not assume any additional locale-specific behavior that the client has not requested.

## Product scope
1. **Customer management:** Add customers with a name, phone number, and positive whole-rupee udhaar limit. Do not allow duplicate phone numbers.
2. **Udhaar management:** Record a positive whole-rupee udhaar amount and date for a known customer, subject to that customer's limit.
3. **Payment management:** Record a positive whole-rupee payment and date for a known customer, up to their current balance.
4. **Customer balances:** Show every customer and calculate each balance independently from accepted udhaar and payments.
5. **Persistence and feedback:** Restore saved data after refresh and clearly explain refused actions without changing data.
6. **Customer ledger:** Open one customer's read-only history with date, particulars (udhaar or payment), amount, and running balance for each accepted transaction.

## Business rules
The authoritative numbered rules are in [client-brief.md](../client-brief.md). Keep their numbers and meaning stable in implementation and documentation:
- **R1:** A customer needs a name, phone number, and positive whole-rupee udhaar limit. Phone numbers must be unique.
- **R2:** Udhaar and payment amounts must be positive whole rupees.
- **R3:** A customer's balance is their accepted udhaar minus their accepted payments; customers have separate balances.
- **R4:** Refuse new udhaar if it would put the balance above the customer's limit. A balance exactly at the limit is allowed.
- **R5:** A payment cannot exceed the customer's current balance.
- **R6:** A refused operation changes nothing and the page shows a clear message.
- **R7:** Data remains available after refreshing the page.

## Success criteria
- A shop owner can add a valid customer and see that customer with a zero balance.
- Accepted udhaar increases only the selected customer's balance and is refused if it exceeds their limit.
- Accepted payments reduce only the selected customer's balance and cannot make it negative.
- Invalid or refused operations leave saved data and balances unchanged and provide a clear error.
- Customer and transaction data can be restored after a page refresh.
- A shop owner can view one customer's complete transaction history in date order and verify each running balance against the current customer balance.
- The protected existing T1–T8 business-rule tests continue to pass.

## Out of scope
- Login or user accounts.
- Online payments or payment processing.
- SMS or messaging.
- Printing or exporting customer statements.
- Any additional features or business rules not agreed in the client brief.

## Delivery boundaries
Build the browser-only application using the constraints in [tech.md](./tech.md). Implement and validate one roadmap task at a time; the feature documents under `specs/features/` define the detailed feature contracts.
