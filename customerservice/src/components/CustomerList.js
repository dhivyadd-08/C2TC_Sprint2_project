import React from 'react';
import './CustomerList.css';

const CustomerList = ({ customers, fetchCustomers, setEditingCustomer }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/customerservice/${id}`, {
        method: 'DELETE',
      });
      fetchCustomers();
    } catch (error) {
      console.error('Error deleting customer:', error);
    }
  };

  return (
    <div className="customer-list-container">
      <h2>Customer Records</h2>
      {customers.length === 0 ? (
        <p className="no-data">No customers available.</p>
      ) : (
        <div className="customer-grid">
          {customers.map((customer) => (
            <div key={customer.c_id} className="customer-card">
              <div className="customer-details">
                <h3>{customer.c_name}</h3>
                <p><strong>ID:</strong> {customer.c_id}</p>
                <p><strong>Address:</strong> {customer.address}</p>
                <p><strong>Email:</strong> {customer.email}</p>
                <p><strong>Phone:</strong> {customer.phone}</p>
                <p><strong>Age:</strong> {customer.c_age}</p>
                <p><strong>Gender:</strong> {customer.gender}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCustomer(customer)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(customer.c_id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerList;
