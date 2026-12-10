# AGENTS.md: rules for AI in this project

## How we work
- Before starting, read `client-brief.md`, `specs/mission.md`, `specs/tech.md`, `specs/roadmap.md`, and the relevant feature documents.
- Do not write application code until the feature's `spec.md`, `requirements.md`, `plan.md`, and `validation.md` are complete and consistent with the client brief.
- Work on one focused task at a time. Validate it and stop for the user's review before starting another task.
- If requirements or a consequential implementation decision are unclear, ask the user instead of inventing a rule or behavior.
- If an agreed requirement changes, update the relevant feature documents and `specs/roadmap.md` before changing application code.
- Do not modify files under `specs/features/` unless the current task requires it; never edit the protected test harness or given tests.
- The customer ledger is documented as a read-only derived view. Do not implement it unless the current task explicitly requests implementation.

## Tech rules
- Use only browser HTML, CSS, and JavaScript. Do not install dependencies or introduce a build step.
- `index.html` is the page. Use `ui.js` for UI interactions and `localStorage` persistence.
- `logic.js` contains business rules only; it must not access the page or `localStorage`.
- Load scripts with regular script tags, not `type="module"`, and load `logic.js` before code that uses it.
- Keep the required API and return shapes below. The feature documents and `specs/tech.md` are the reference.
- Do not change `test-tool.js`, `tests.html`, or the given T1–T8 tests in `tests.js`.

## Required logic.js API
- `createKhata(savedData)` returns an object with the functions below. `savedData` is optional.
- `addCustomer({ name, phone, limit })`
- `addUdhaar(phone, amount, date)` (date uses `YYYY-MM-DD`, e.g. `"2026-12-09"`)
- `addPayment(phone, amount, date)` (same date format)
- `getBalance(phone)` returns a number
- `getLedger(phone)` returns the derived ledger entries defined in `specs/tech.md`
- `getData()` returns the data to save
- The three "add" functions return `{ ok: true }` or `{ ok: false, error: "clear message" }`

## Agent working rules
These rules govern how AI agents work; they do not add product features.
- Keep changes focused on the agreed task and avoid unrelated refactors or features.
- Follow existing project patterns and prefer the smallest implementation that satisfies the documented requirements.
- Run the relevant validation steps after a change; report what ran and any failures accurately.
- Keep documentation, tests, and implementation consistent. Never hide a failed check or silently change its expected behavior.
