import React, { useState, useEffect } from "react";
import "./CustomerForm.css";

const CustomerForm = ({ fetchCustomers, editingCustomer, setEditingCustomer }) => {
  const [customer, setCustomer] = useState({
    c_name: "",
    address: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (editingCustomer) {
      setCustomer(editingCustomer);
    }
  }, [editingCustomer]);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let url = "http://localhost:8080/customerservice";
      let method = "POST";

      if (editingCustomer) {
        url +='/${editingCustomer.c_id}';
        method = "PUT";
      }

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(customer),
      });

      // Safely parse response
      const text = await response.text();
      try {
        const data = JSON.parse(text);
        console.log("Server response:", data);
      } catch {
        console.log("Server sent plain text:", text);
      }

      fetchCustomers();
      setCustomer({ c_name: "", address: "", email: "", phone: "" });
      setEditingCustomer(null);

    } catch (error) {
      console.error("Error saving customer:", error);
    }
  };

  return (
    <div className="customer-form-container">
      <h2>{editingCustomer ? "Edit Customer" : "Add Customer"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="c_name"
          placeholder="Customer Name"
          value={customer.c_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={customer.address}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={customer.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={customer.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">{editingCustomer ? "Update" : "Add"}</button>
        {editingCustomer && (
          <button
            type="button"
            className="cancel-btn"
            onClick={() => {
              setEditingCustomer(null);
              setCustomer({ c_name: "", address: "", email: "", phone: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default CustomerForm;