import React from 'react';

const ViewDataDetails = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{ textAlign: 'center', marginBottom: '15px' }}>
          <img 
            src={item.thumbnail} 
            alt={item.title} 
            style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} 
          />
        </div>
        <h3>📦 Product Details</h3>
        <hr />
        <div className="details-body">
          <p><strong>ID:</strong> {item.id}</p>
          <p><strong>Title:</strong> {item.title}</p>
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Price:</strong> ${item.price}</p>
          <p><strong>Stock:</strong> {item.stock} items</p>
          <p><strong>Rating:</strong> ⭐ {item.rating || 'N/A'}</p>
          <p><strong>Description:</strong> {item.description || 'No description provided.'}</p>
        </div>
        <div className="modal-actions">
          <button className="btn btn-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewDataDetails;