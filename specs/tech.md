# Technical specification

## Stack and runtime
- **HTML:** `index.html` is the browser application's page and UI entry point.
- **CSS:** Use CSS for presentation; do not add a CSS framework or build-time styling tool.
- **JavaScript:** Use plain browser JavaScript for business logic and UI behavior.
- **Runtime:** The application runs in the user's browser. There is no server or backend in the agreed scope.
- **Persistence:** Use the browser's `localStorage` from `ui.js` to save and restore application data across refreshes.
- **Dependencies and build:** Do not install packages, add third-party dependencies, or introduce a build step.

## File responsibilities
- `index.html`: page structure and regular script tags.
- `logic.js`: business rules and in-memory state only. It must not access the DOM, browser UI, or `localStorage`.
- `ui.js`: button/form behavior, rendering, user-facing messages, and `localStorage` integration. Add this file when UI work begins.
- `tests.html`, `tests.js`, and `test-tool.js`: provided browser test harness.

Load scripts with normal script tags, not `type="module"`. Load `logic.js` before scripts that call its API. Keep UI and storage concerns out of `logic.js`.

## Required business-logic API
`logic.js` must expose the following browser-global API for the application and existing tests:
- `createKhata(savedData)` creates a khata instance and accepts optional saved data.
- `addCustomer({ name, phone, limit })` adds a customer.
- `addUdhaar(phone, amount, date)` records udhaar. Dates use the `YYYY-MM-DD` form, for example `2026-12-09`.
- `addPayment(phone, amount, date)` records a payment in the same date form.
- `getBalance(phone)` returns that customer's balance as a number.
- `getLedger(phone)` returns that customer's derived ledger entries; it does not mutate or persist data.
- `getData()` returns the state required to save and restore customers and transactions.

Each of the three add functions returns `{ ok: true }` when accepted or `{ ok: false, error: "clear message" }` when refused. Validate and enforce all business rules in `logic.js`; the UI must present refusal messages and must not persist a refused change.

`getLedger(phone)` returns an array of `{ date, particulars, amount, balance }` entries. `particulars` is `"Udhaar"` or `"Payment"`; `amount` is the positive transaction amount; `balance` is the outstanding balance after that entry. Return entries oldest-date-first. For entries on the same date, list udhaar before payments and preserve the existing order within each transaction type. Return an empty array when the customer has no entries.

## Data and behavior constraints
- Amounts and limits are whole rupees; the client brief is authoritative for allowed values and transaction behavior.
- Keep each customer's balance independent. Associate transactions with the appropriate customer and preserve their supplied dates.
- `getData()` returns a plain object with `customers`, `udhaar`, and `payments` arrays. Customer records contain `{ name, phone, limit }`; transaction records contain `{ phone, amount, date }`.
- `createKhata(savedData)` restores those collections. A missing collection is treated as empty to support data saved before that feature was implemented.
- Customer ledger entries are calculated from the existing `udhaar` and `payments` arrays. Do not store a second copy of ledger rows.
- `getData()` must provide the information needed for the UI to restore customer and transaction state. The UI owns serialization and browser storage.
- Do not add unspecified phone-number normalization, date restrictions, or other business rules. Ask for clarification if implementation requires a decision not covered by the brief or feature documents.

## Compatibility and protected files
- Preserve the API names and signatures above.
- Do not change `test-tool.js`, `tests.html`, or the given T1–T8 tests in `tests.js`.
- Use the feature validation documents and the existing browser test harness. No external test or build tooling is required.
- Follow [AGENTS.md](../AGENTS.md) and the sequenced work in [roadmap.md](./roadmap.md).
