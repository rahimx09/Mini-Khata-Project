// The 8 given tests. Do not change them. Add your own at the bottom.
function shop() { const k = createKhata(); accepted(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 }), "Add customer"); return k; }

test("T1 (R3) Udhaar of 1,500 makes the balance 1,500", () => {
  const k = shop(); accepted(k.addUdhaar("0300-1", 1500, "2026-12-01")); equal(k.getBalance("0300-1"), 1500, "Balance");
});
test("T2 (R3) Payment of 500 makes the balance 1,000", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); accepted(k.addPayment("0300-1", 500, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T3 (R1) The same phone number twice is refused", () => {
  const k = shop(); refused(k.addCustomer({ name: "Sara", phone: "0300-1", limit: 3000 }), "Second customer");
});
test("T4 (R2) Amounts of 0 and -100 are refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Amount 0"); refused(k.addUdhaar("0300-1", -100, "2026-12-01"), "Amount -100"); equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T5 (R4) Udhaar exactly up to the limit is accepted", () => {
  const k = shop(); k.addUdhaar("0300-1", 4000, "2026-12-01"); accepted(k.addUdhaar("0300-1", 1000, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T6 (R4, R6) Rs 1 above the limit is refused and the balance stays the same", () => {
  const k = shop(); k.addUdhaar("0300-1", 5000, "2026-12-01"); refused(k.addUdhaar("0300-1", 1, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T7 (R5) A payment bigger than the balance is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 1001, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T8 (R3) Two customers have separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-1", 700, "2026-12-01"); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getBalance("0300-1"), 700, "Ahmed"); equal(k.getBalance("0300-2"), 200, "Sara");
});

// MY TESTS (write these after the client change)
test("T9 (CL-2) Ledger includes only the selected customer's transactions", () => {
  const k = shop();
  accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 }));
  accepted(k.addUdhaar("0300-1", 700, "2026-12-01"));
  accepted(k.addUdhaar("0300-2", 200, "2026-12-01"));
  accepted(k.addPayment("0300-1", 100, "2026-12-02"));
  equal(JSON.stringify(k.getLedger("0300-1")), JSON.stringify([
    { date: "2026-12-01", particulars: "Udhaar", amount: 700, balance: 700 },
    { date: "2026-12-02", particulars: "Payment", amount: 100, balance: 600 }
  ]), "Ahmed ledger");
});
test("T10 (CL-4, CL-5) Ledger sorts dates and same-date transaction types", () => {
  const k = shop();
  accepted(k.addUdhaar("0300-1", 10, "2026-12-02"));
  accepted(k.addUdhaar("0300-1", 20, "2026-12-02"));
  accepted(k.addUdhaar("0300-1", 30, "2026-12-01"));
  accepted(k.addPayment("0300-1", 5, "2026-12-02"));
  accepted(k.addPayment("0300-1", 3, "2026-12-02"));
  equal(JSON.stringify(k.getLedger("0300-1").map((entry) => [
    entry.date, entry.particulars, entry.amount
  ])), JSON.stringify([
    ["2026-12-01", "Udhaar", 30],
    ["2026-12-02", "Udhaar", 10],
    ["2026-12-02", "Udhaar", 20],
    ["2026-12-02", "Payment", 5],
    ["2026-12-02", "Payment", 3]
  ]), "Ledger order");
});
test("T11 (CL-6, CL-8) Running balances match each transaction and final balance", () => {
  const k = shop();
  accepted(k.addUdhaar("0300-1", 800, "2026-12-01"));
  accepted(k.addPayment("0300-1", 300, "2026-12-02"));
  accepted(k.addUdhaar("0300-1", 200, "2026-12-03"));
  equal(JSON.stringify(k.getLedger("0300-1").map((entry) => entry.balance)), JSON.stringify([800, 500, 700]), "Running balances");
  equal(k.getLedger("0300-1")[2].balance, k.getBalance("0300-1"), "Final ledger balance");
});
test("T12 (CL-8) Customer without transactions has an empty ledger and zero balance", () => {
  const k = shop();
  equal(JSON.stringify(k.getLedger("0300-1")), "[]", "Empty ledger");
  equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T13 (CL-10, CL-11) Ledger queries do not mutate khata data", () => {
  const k = shop();
  accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 }));
  accepted(k.addUdhaar("0300-1", 700, "2026-12-01"));
  accepted(k.addPayment("0300-1", 100, "2026-12-02"));
  accepted(k.addUdhaar("0300-2", 200, "2026-12-01"));
  const before = JSON.stringify(k.getData());
  k.getLedger("0300-1");
  k.getLedger("0300-2");
  k.getLedger("unknown");
  equal(JSON.stringify(k.getData()), before, "Khata data");
});
