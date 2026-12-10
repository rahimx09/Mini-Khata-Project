# Roadmap

Work through one feature at a time and check it before moving to the next.

1. **Customer management** — define customer data and enforce R1.
2. **Udhaar management** — record valid udhaar, calculate balances, and enforce limits (R2, R3, R4).
3. **Payment management** — record valid payments and enforce the balance restriction (R2, R3, R5).
4. **Application integration** — connect the UI, show customers and balances, persist data, and display clear refusal messages (R6, R7).

Use each feature's `validation.md` for its checks. The existing T1–T8 tests in `tests.js` are protected and cover core business rules.
