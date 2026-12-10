# Implementation roadmap

Implement one focused task at a time. For each task, read its feature documents, implement only that task, run the listed validation, and stop for the user's review before starting the next task. The [client brief](../client-brief.md) is authoritative for product behavior; its rule numbers R1–R7 must remain stable.

## Feature document index

| Sequence | Feature | Specification | Requirements | Plan | Validation |
|---|---|---|---|---|---|
| 1 | Customer management | [spec](./features/01-customer-management/spec.md) | [requirements](./features/01-customer-management/requirements.md) | [plan](./features/01-customer-management/plan.md) | [validation](./features/01-customer-management/validation.md) |
| 2 | Udhaar management | [spec](./features/02-udhaar-management/spec.md) | [requirements](./features/02-udhaar-management/requirements.md) | [plan](./features/02-udhaar-management/plan.md) | [validation](./features/02-udhaar-management/validation.md) |
| 3 | Payment management | [spec](./features/03-payment-management/spec.md) | [requirements](./features/03-payment-management/requirements.md) | [plan](./features/03-payment-management/plan.md) | [validation](./features/03-payment-management/validation.md) |
| 4 | Customer ledger | [spec](./features/04-customer-ledger/spec.md) | [requirements](./features/04-customer-ledger/requirements.md) | [plan](./features/04-customer-ledger/plan.md) | [validation](./features/04-customer-ledger/validation.md) |

Each feature's `spec.md`, `requirements.md`, `plan.md`, and `validation.md` must be complete and consistent before application code for that feature is written. These feature documents are the detailed contracts; this roadmap defines implementation order and cross-feature integration.

## 0. Foundation and contract check
1. Read [mission.md](./mission.md), [tech.md](./tech.md), [client-brief.md](../client-brief.md), and the four documents for the feature being started.
2. Confirm scope, dependencies, relevant R1–R7 rules, required API, and validation steps.
3. Keep `createKhata(savedData)`, the API in [tech.md](./tech.md), and protected T1–T8 tests unchanged.
4. Resolve any missing or conflicting requirement before coding; do not infer unspecified product behavior.

**Exit check:** The current task and its acceptance checks are clear; no undocumented requirement is needed to begin.

## 1. Customer management — R1, R3, R6, R7
**Contract:** [customer spec](./features/01-customer-management/spec.md), [requirements](./features/01-customer-management/requirements.md), [plan](./features/01-customer-management/plan.md), and [validation](./features/01-customer-management/validation.md).

1. Implement customer initialization from optional saved data and `addCustomer({ name, phone, limit })` in `logic.js`.
2. Require name and phone values; require a positive whole-rupee limit; reject duplicate phone numbers.
3. Make each refusal return a clear error without mutating customer records or any other state.
4. Include customer information in `getData()` so the UI can persist and restore it.
5. In UI integration, render each customer and their current balance; a new customer starts at zero.
6. Complete the customer-focused logic checks. Run T3 if the harness supports selecting it; defer T8 (which also requires udhaar) and the full protected suite until all business-logic APIs are implemented. Defer UI integration checks to step 4.

**Exit check:** Valid customers can be added; invalid and duplicate additions leave data unchanged; customers have independent zero-initialized balances and are restorable.

## 2. Udhaar management — R2, R3, R4, R6, R7
**Dependency:** Customer management is complete.

**Contract:** [udhaar spec](./features/02-udhaar-management/spec.md), [requirements](./features/02-udhaar-management/requirements.md), [plan](./features/02-udhaar-management/plan.md), and [validation](./features/02-udhaar-management/validation.md).

1. Implement `addUdhaar(phone, amount, date)` and balance calculation in `logic.js`.
2. Accept only a known customer and positive whole-rupee amount.
3. Associate accepted transactions with the correct customer and retain the supplied `YYYY-MM-DD` date.
4. Calculate each customer's balance independently as accepted udhaar minus accepted payments.
5. Accept a transaction that brings the balance exactly to the customer's limit; refuse one that exceeds it.
6. Ensure refusals return clear errors and leave transactions, balances, and saved data unchanged; include accepted udhaar in `getData()`.
7. Complete the udhaar-focused logic checks. Run its protected tests if the harness supports selecting them; otherwise defer the suite until all business-logic APIs are implemented. Defer UI integration checks to step 4.

**Exit check:** Udhaar changes only the target customer's balance, limit boundary behavior matches R4, and accepted transactions survive save/restore.

## 3. Payment management — R2, R3, R5, R6, R7
**Dependencies:** Customer management and udhaar/balance calculation are complete.

**Contract:** [payment spec](./features/03-payment-management/spec.md), [requirements](./features/03-payment-management/requirements.md), [plan](./features/03-payment-management/plan.md), and [validation](./features/03-payment-management/validation.md).

1. Implement `addPayment(phone, amount, date)` in `logic.js`.
2. Accept only a known customer and positive whole-rupee amount.
3. Refuse an amount greater than the customer's current balance; accept an amount equal to the balance.
4. Associate accepted payments with the correct customer, retain the supplied date, and include them in `getData()`.
5. Make refusals clear and atomic: no transaction, balance, or saved-data changes.
6. Complete the payment-focused logic checks. Once all business-logic APIs are implemented, run the protected T1–T8 suite and confirm the feature-specific T2 and T7 results. Defer UI integration checks to step 4.

**Exit check:** A payment decreases only the target customer's balance, cannot make it negative, and accepted payments survive save/restore.

## 4. UI and persistence integration — R6, R7
**Dependencies:** The customer, udhaar, and payment business-logic tasks are complete.

1. Replace the placeholder content in `index.html` with the in-scope customer, udhaar, payment, and customer-balance interface.
2. Implement page interactions, rendering, clear success/refusal feedback, and `localStorage` persistence in `ui.js`.
3. On startup, restore saved data into `createKhata(savedData)`; after an accepted operation, save `getData()` and refresh the displayed balances.
4. Do not save an operation that the business logic refuses. Keep all rule enforcement in `logic.js`.
5. Load regular scripts in dependency order, with `logic.js` before `ui.js`; do not use ES modules.
6. Complete the UI integration checks in all three feature `validation.md` documents. Test customer creation, udhaar, payment, refusal feedback, customer list/balances, and refresh restoration end to end.

**Exit check:** Every in-scope workflow is usable in the browser, refusal messages are visible without persisting refused changes, and accepted data and balances survive refresh.

## 5. Customer ledger — read-only history (R3, R7)
**Dependencies:** Customer, udhaar, payment, and UI/persistence tasks are complete.

**Contract:** [customer ledger spec](./features/04-customer-ledger/spec.md), [requirements](./features/04-customer-ledger/requirements.md), [plan](./features/04-customer-ledger/plan.md), and [validation](./features/04-customer-ledger/validation.md).

1. Add `getLedger(phone)` to `logic.js` as a derived, non-mutating query over the customer's accepted udhaar and payments.
2. Return one entry per accepted transaction with date, particulars (`Udhaar` or `Payment`), positive amount, and balance after the entry.
3. Sort entries oldest-date-first. For matching dates, place udhaar before payments and preserve array order within each transaction type.
4. Add a customer-row action in `ui.js` that opens that customer's ledger. Display only that customer's entries and a useful empty state when there are none.
5. Do not create a second stored ledger or change existing transaction data. Keep ledger viewing read-only.
6. Add ledger-specific tests after T8 without editing the protected T1–T8 tests; complete the manual and UI checks in the feature validation document.

**Exit check:** Each selected customer's ledger contains all and only their accepted transactions, each row's running balance is correct, and the final balance equals `getBalance(phone)`.

## 6. Integrated verification
1. Run protected browser tests T1–T8 using `tests.html`; do not edit `test-tool.js`, `tests.html`, or the given tests in `tests.js`.
2. Run the new ledger tests after T8 and complete all deferred UI integration checks from step 4 and ledger checks from step 5.
3. Verify the client-brief rules, required API, and script/file boundaries remain satisfied.
4. Report exactly which checks ran and any failures. Stop for review; do not start an additional task without user direction.

## Ordering and scope
Customer management provides the identity and limit required by both transaction features. Udhaar establishes balance calculation, which payment management uses. UI and persistence integration follows the business logic. Customer ledger comes last because it reads the completed customer and transaction data and adds no separate stored state. Do not add features beyond [mission.md](./mission.md) and [client-brief.md](../client-brief.md) without agreement.
