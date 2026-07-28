import React, { useState } from 'react';

const AddDataModal = ({ onAdd, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    stock: '',
    thumbnail: 'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...formData,
      id: Date.now(), // Unique ID
      price: Number(formData.price),
      stock: Number(formData.stock)
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>➕ Add New Product</h3>
        <hr />
        <form onSubmit={handleSubmit} className="edit-form">
          <label>Title:</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />

          <label>Category:</label>
          <input type="text" name="category" value={formData.category} onChange={handleChange} required />

          <label>Price ($):</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} required />

          <label>Stock:</label>
          <input type="number" name="stock" value={formData.stock} onChange={handleChange} required />

          <label>Image URL:</label>
          <input type="text" name="thumbnail" value={formData.thumbnail} onChange={handleChange} required />

          <div className="modal-actions">
            <button type="submit" className="btn btn-save">Add Product</button>
            <button type="button" className="btn btn-close" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDataModal;