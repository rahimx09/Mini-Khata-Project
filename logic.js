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

  function getBalance(phone) {
    return 0;
  }

  function getData() {
    return {
      customers: customers.map(function (customer) {
        return {
          name: customer.name,
          phone: customer.phone,
          limit: customer.limit
        };
      })
    };
  }

  return {
    addCustomer: addCustomer,
    getBalance: getBalance,
    getData: getData
  };
}
