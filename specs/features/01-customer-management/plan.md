# Customer management plan

## Files
- `logic.js`: implement customer validation and storage through `createKhata(savedData)` and `addCustomer({ name, phone, limit })`.
- `index.html`: provide the application page; UI work belongs in `ui.js` when implemented.
- `tests.js`: contains the protected customer uniqueness check in T3 and separate-balance check in T8.

## Data
Keep each customer’s name, phone, and limit in the data returned by `getData()`. Do not allow duplicate phone numbers.

## Function behavior
- `createKhata(savedData)` initializes customer data from optional saved data.
- `addCustomer({ name, phone, limit })` returns `{ ok: true }` on success or `{ ok: false, error: "clear message" }` when refused.
- Refused changes must not modify the stored data.

## Persistence
The UI layer is responsible for saving and restoring `getData()` through `localStorage`; business logic must not access browser storage.
