import React, { useState, useEffect } from 'react';

const EditDataModal = ({ item, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    stock: ''
  });

  useEffect(() => {
    if (item) {
      setFormData({
        title: item.title,
        category: item.category,
        price: item.price,
        stock: item.stock
      });
    }
  }, [item]);

  if (!item) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...item, ...formData, price: Number(formData.price), stock: Number(formData.stock) });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>✏️ Edit Record</h3>
        <hr />
        <form onSubmit={handleSubmit} className="edit-form">
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label>Price ($):</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label>Stock:</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <div className="modal-actions">
            <button type="submit" className="btn btn-save">Save Changes</button>
            <button type="button" className="btn btn-close" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDataModal;