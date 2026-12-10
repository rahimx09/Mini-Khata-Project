# Technical constraints

## Allowed technology
- Use only HTML, CSS, and JavaScript.
- Do not install dependencies or add a build step.
- Load JavaScript with normal script tags; do not use ES modules.

## File responsibilities
- `index.html` is the application page.
- `logic.js` contains business rules only. It must not access the page or `localStorage`.
- When the application UI is implemented, use `ui.js` for button behavior and `localStorage` persistence.
- `tests.html`, `tests.js`, and `test-tool.js` provide the given browser test harness.

## Compatibility and preservation
- Keep the required `createKhata(savedData)` API and function names from [AGENTS.md](../AGENTS.md).
- Do not change `test-tool.js`, `tests.html`, or the given tests T1 to T8 in `tests.js`.
- Preserve the client brief's numbered rules and return clear errors for refused actions.
