# Udhaar management plan

## Files
- `logic.js`: implement `addUdhaar(phone, amount, date)` and `getBalance(phone)`.
- `index.html`: application page; UI work belongs in `ui.js` when implemented.
- `tests.js`: protected checks T1, T4, T5, T6, and T8 cover core udhaar and balance behavior.

## Data
Record accepted udhaar with its customer phone, amount, and date as part of the data returned by `getData()`.

## Function behavior
- Accept only a known customer and a whole-rupee amount greater than 0.
- Before recording, verify that the resulting balance will not exceed that customer's limit.
- On refusal, return `{ ok: false, error: "clear message" }` and leave data unchanged.
- Calculate each customer's balance as their accepted udhaar less their accepted payments.

## Persistence
The UI layer saves/restores `getData()` through `localStorage`. Keep persistence out of `logic.js`.
