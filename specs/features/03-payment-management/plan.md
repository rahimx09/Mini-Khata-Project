# Payment management plan

## Files
- `logic.js`: implement `addPayment(phone, amount, date)` and update balance calculation.
- `index.html`: application page; UI work belongs in `ui.js` when implemented.
- `tests.js`: protected checks T2 and T7 cover payment balance behavior.

## Data
Record accepted payments with their customer phone, amount, and date as part of the data returned by `getData()`.

## Function behavior
- Accept only a known customer and a whole-rupee amount greater than 0.
- Refuse a payment greater than the customer's current balance.
- On refusal, return `{ ok: false, error: "clear message" }` and leave data unchanged.
- Subtract accepted payments from only the matching customer's balance.

## Persistence
The UI layer saves/restores `getData()` through `localStorage`. Keep persistence out of `logic.js`.
