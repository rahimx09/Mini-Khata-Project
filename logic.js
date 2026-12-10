function isValidDateFormat(date) {
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date);
}

function createKhata(savedData) {
  if (savedData === undefined) {
    savedData = {};
  }

  if (savedData === null || typeof savedData !== "object" || Array.isArray(savedData)) {
    throw new TypeError("Saved khata data must be an object.");
  }

  var savedCustomers = savedData.customers === undefined ? [] : savedData.customers;
  if (!Array.isArray(savedCustomers)) {
    throw new TypeError("Saved customers must be an array.");
  }

  var customers = savedCustomers.map(function (customer) {
    if (
      customer === null ||
      typeof customer !== "object" ||
      Array.isArray(customer) ||
      typeof customer.name !== "string" ||
      customer.name.trim() === "" ||
      typeof customer.phone !== "string" ||
      customer.phone.trim() === "" ||
      !Number.isInteger(customer.limit) ||
      customer.limit <= 0
    ) {
      throw new TypeError("Saved customer data is invalid.");
    }

    return {
      name: customer.name,
      phone: customer.phone,
      limit: customer.limit
    };
  });

  var savedPhones = [];
  customers.forEach(function (customer) {
    if (savedPhones.indexOf(customer.phone) !== -1) {
      throw new TypeError("Saved customer phone numbers must be unique.");
    }
    savedPhones.push(customer.phone);
  });

  function hasCustomer(phone) {
    return customers.some(function (customer) {
      return customer.phone === phone;
    });
  }

  function loadTransactions(collectionName) {
    var savedTransactions = savedData[collectionName] === undefined ? [] : savedData[collectionName];
    if (!Array.isArray(savedTransactions)) {
      throw new TypeError("Saved " + collectionName + " must be an array.");
    }

    return savedTransactions.map(function (transaction) {
      if (
        transaction === null ||
        typeof transaction !== "object" ||
        Array.isArray(transaction) ||
        !hasCustomer(transaction.phone) ||
        !Number.isInteger(transaction.amount) ||
        transaction.amount <= 0 ||
        !isValidDateFormat(transaction.date)
      ) {
        throw new TypeError("Saved " + collectionName + " transaction is invalid.");
      }

      return {
        phone: transaction.phone,
        amount: transaction.amount,
        date: transaction.date
      };
    });
  }

  var udhaar = loadTransactions("udhaar");
  var payments = loadTransactions("payments");

  function addCustomer(customerData) {
    if (customerData === null || typeof customerData !== "object" || Array.isArray(customerData)) {
      return { ok: false, error: "Customer details are required." };
    }

    var name = customerData.name;
    var phone = customerData.phone;
    var limit = customerData.limit;

    if (typeof name !== "string" || name.trim() === "") {
      return { ok: false, error: "Customer name is required." };
    }

    if (typeof phone !== "string" || phone.trim() === "") {
      return { ok: false, error: "Customer phone number is required." };
    }

    if (!Number.isInteger(limit) || limit <= 0) {
      return { ok: false, error: "Udhaar limit must be a whole number greater than 0." };
    }

    if (customers.some(function (customer) { return customer.phone === phone; })) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    customers.push({ name: name, phone: phone, limit: limit });
    return { ok: true };
  }

  function addUdhaar(phone, amount, date) {
    if (!hasCustomer(phone)) {
      return { ok: false, error: "Customer was not found." };
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Udhaar amount must be a whole number greater than 0." };
    }

    if (!isValidDateFormat(date)) {
      return { ok: false, error: "Date must use the YYYY-MM-DD format." };
    }

    var customer = customers.filter(function (item) {
      return item.phone === phone;
    })[0];
    if (getBalance(phone) + amount > customer.limit) {
      return { ok: false, error: "Udhaar would exceed this customer's limit." };
    }

    udhaar.push({ phone: phone, amount: amount, date: date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    if (!hasCustomer(phone)) {
      return { ok: false, error: "Customer was not found." };
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Payment amount must be a whole number greater than 0." };
    }

    if (!isValidDateFormat(date)) {
      return { ok: false, error: "Date must use the YYYY-MM-DD format." };
    }

    if (amount > getBalance(phone)) {
      return { ok: false, error: "Payment cannot be greater than the current balance." };
    }

    payments.push({ phone: phone, amount: amount, date: date });
    return { ok: true };
  }

  function getBalance(phone) {
    var totalUdhaar = udhaar.reduce(function (total, transaction) {
      return transaction.phone === phone ? total + transaction.amount : total;
    }, 0);
    var totalPayments = payments.reduce(function (total, transaction) {
      return transaction.phone === phone ? total + transaction.amount : total;
    }, 0);

    return totalUdhaar - totalPayments;
  }

  function getData() {
    return {
      customers: customers.map(function (customer) {
        return {
          name: customer.name,
          phone: customer.phone,
          limit: customer.limit
        };
      }),
      udhaar: udhaar.map(function (transaction) {
        return {
          phone: transaction.phone,
          amount: transaction.amount,
          date: transaction.date
        };
      }),
      payments: payments.map(function (transaction) {
        return {
          phone: transaction.phone,
          amount: transaction.amount,
          date: transaction.date
        };
      })
    };
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getData: getData
  };
}
