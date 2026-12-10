(function () {
  var storageKey = "miniKhataData";
  var feedback = document.getElementById("feedback");
  var customerForm = document.getElementById("customer-form");
  var udhaarForm = document.getElementById("udhaar-form");
  var paymentForm = document.getElementById("payment-form");
  var customerList = document.getElementById("customer-list");
  var udhaarCustomer = document.getElementById("udhaar-customer");
  var paymentCustomer = document.getElementById("payment-customer");
  var ledgerDetail = document.getElementById("customer-ledger-detail");
  var ledgerIdentity = document.getElementById("customer-ledger-identity");
  var ledgerBalance = document.getElementById("customer-ledger-balance");
  var ledgerList = document.getElementById("customer-ledger-list");
  var selectedLedgerPhone = null;
  var khata = loadKhata();

  function showMessage(message, type) {
    feedback.textContent = message;
    feedback.className = "feedback " + type;
    feedback.hidden = false;
  }

  function disableForms() {
    document.querySelectorAll("form input, form select, form button").forEach(function (control) {
      control.disabled = true;
    });
  }

  function loadKhata() {
    var serialized;
    try {
      serialized = window.localStorage.getItem(storageKey);
    } catch (error) {
      showMessage("Browser storage is unavailable. Saved khata data cannot be loaded. " + error.message, "error");
      disableForms();
      return null;
    }

    if (serialized === null) {
      return createKhata();
    }

    var savedData;
    try {
      savedData = JSON.parse(serialized);
    } catch (error) {
      showMessage("Saved khata data could not be read. " + error.message, "error");
      disableForms();
      return null;
    }

    try {
      return createKhata(savedData);
    } catch (error) {
      showMessage("Saved khata data is invalid. " + error.message, "error");
      disableForms();
      return null;
    }
  }

  function appendCustomerOptions(select, customers) {
    while (select.firstChild) {
      select.removeChild(select.firstChild);
    }

    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = customers.length ? "Select a customer" : "Add a customer first";
    select.appendChild(placeholder);

    customers.forEach(function (customer) {
      var option = document.createElement("option");
      option.value = customer.phone;
      option.textContent = customer.name + " — " + customer.phone;
      select.appendChild(option);
    });

    select.disabled = customers.length === 0;
  }

  function appendCell(row, value, className) {
    var cell = document.createElement("td");
    cell.textContent = value;
    if (className) {
      cell.className = className;
    }
    row.appendChild(cell);
  }

  function renderCustomers() {
    var data = khata.getData();
    while (customerList.firstChild) {
      customerList.removeChild(customerList.firstChild);
    }

    if (data.customers.length === 0) {
      var emptyRow = document.createElement("tr");
      var emptyCell = document.createElement("td");
      emptyCell.className = "empty-state";
      emptyCell.colSpan = 5;
      emptyCell.textContent = "No customers yet. Add a customer above to start your khata.";
      emptyRow.appendChild(emptyCell);
      customerList.appendChild(emptyRow);
    } else {
      data.customers.forEach(function (customer) {
        var row = document.createElement("tr");
        appendCell(row, customer.name, "customer-name");
        appendCell(row, customer.phone);
        appendCell(row, "Rs. " + customer.limit);
        appendCell(row, "Rs. " + khata.getBalance(customer.phone), "balance");
        var actionCell = document.createElement("td");
        var ledgerButton = document.createElement("button");
        ledgerButton.type = "button";
        ledgerButton.className = "ledger-action";
        ledgerButton.setAttribute("data-ledger-phone", customer.phone);
        ledgerButton.setAttribute("aria-label", "View ledger for " + customer.name);
        ledgerButton.textContent = "View ledger";
        actionCell.appendChild(ledgerButton);
        row.appendChild(actionCell);
        customerList.appendChild(row);
      });
    }

    appendCustomerOptions(udhaarCustomer, data.customers);
    appendCustomerOptions(paymentCustomer, data.customers);
    udhaarForm.querySelectorAll("input, button").forEach(function (control) {
      control.disabled = data.customers.length === 0;
    });
    paymentForm.querySelectorAll("input, button").forEach(function (control) {
      control.disabled = data.customers.length === 0;
    });
    if (selectedLedgerPhone !== null) {
      renderLedger(selectedLedgerPhone);
    }
  }

  function renderLedger(phone) {
    var customers = khata.getData().customers;
    var customer = customers.filter(function (item) {
      return item.phone === phone;
    })[0];
    if (!customer) {
      showMessage("Customer was not found.", "error");
      return;
    }

    selectedLedgerPhone = phone;
    ledgerIdentity.textContent = customer.name + " — " + customer.phone;
    ledgerBalance.textContent = "Current balance: Rs. " + khata.getBalance(phone);
    while (ledgerList.firstChild) {
      ledgerList.removeChild(ledgerList.firstChild);
    }

    var entries = khata.getLedger(phone);
    if (entries.length === 0) {
      var emptyRow = document.createElement("tr");
      var emptyCell = document.createElement("td");
      emptyCell.className = "empty-state";
      emptyCell.colSpan = 4;
      emptyCell.textContent = "No transactions recorded for this customer.";
      emptyRow.appendChild(emptyCell);
      ledgerList.appendChild(emptyRow);
    } else {
      entries.forEach(function (entry) {
        var row = document.createElement("tr");
        appendCell(row, entry.date);
        appendCell(row, entry.particulars);
        appendCell(row, "Rs. " + entry.amount);
        appendCell(row, "Rs. " + entry.balance, "balance");
        ledgerList.appendChild(row);
      });
    }
    ledgerDetail.hidden = false;
  }

  function persistState(successMessage) {
    var serialized = JSON.stringify(khata.getData());
    try {
      window.localStorage.setItem(storageKey, serialized);
      showMessage(successMessage, "success");
    } catch (error) {
      showMessage(successMessage + " This change is active for this session but could not be saved in this browser. " + error.message, "error");
    }
  }

  function finishAcceptedAction(form, successMessage) {
    form.reset();
    renderCustomers();
    persistState(successMessage);
  }

  customerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = khata.addCustomer({
      name: customerForm.elements.name.value,
      phone: customerForm.elements.phone.value,
      limit: Number(customerForm.elements.limit.value)
    });

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    finishAcceptedAction(customerForm, "Customer added.");
  });

  udhaarForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = khata.addUdhaar(
      udhaarForm.elements.phone.value,
      Number(udhaarForm.elements.amount.value),
      udhaarForm.elements.date.value
    );

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    finishAcceptedAction(udhaarForm, "Udhaar recorded.");
  });

  paymentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = khata.addPayment(
      paymentForm.elements.phone.value,
      Number(paymentForm.elements.amount.value),
      paymentForm.elements.date.value
    );

    if (!result.ok) {
      showMessage(result.error, "error");
      return;
    }

    finishAcceptedAction(paymentForm, "Payment recorded.");
  });

  customerList.addEventListener("click", function (event) {
    var button = event.target.closest("[data-ledger-phone]");
    if (button) {
      renderLedger(button.getAttribute("data-ledger-phone"));
    }
  });

  document.getElementById("close-ledger").addEventListener("click", function () {
    ledgerDetail.hidden = true;
    selectedLedgerPhone = null;
  });

  if (khata) {
    renderCustomers();
  }
})();
