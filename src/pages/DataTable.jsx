import React from 'react';

const DataTable = ({ data, onView, onEdit, onDelete }) => {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    style={{ width: '45px', height: '45px', borderRadius: '6px', objectFit: 'cover' }} 
                  />
                </td>
                <td><strong>{item.title}</strong></td>
                <td><span className="badge">{item.category}</span></td>
                <td>${item.price}</td>
                <td>{item.stock}</td>
                <td className="action-buttons">
                  <button className="btn btn-view" onClick={() => onView(item)}>View</button>
                  <button className="btn btn-edit" onClick={() => onEdit(item)}>Edit</button>
                  <button className="btn btn-delete" onClick={() => onDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;