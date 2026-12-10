# Customer management

## Purpose
Let the shop owner create a customer record that can be used to record udhaar and payments.

## Scope
- Store each customer's name, phone number, and udhaar limit.
- Keep customer phone numbers unique.
- Keep each customer's balance separate.

## Rules
- **R1:** A customer needs a name, a phone number, and a udhaar limit that is a whole number of rupees above 0. Two customers cannot have the same phone number.
- **R6:** If customer creation is refused, leave the data unchanged and provide a clear message.
- **R7:** Customer data remains available after the page is refreshed.

## Related rules
See [client-brief.md](../../../client-brief.md) for the complete numbered rules.
