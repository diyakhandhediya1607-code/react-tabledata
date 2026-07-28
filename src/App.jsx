import React, { useState, useEffect } from "react";
import Navbar from "./pages/navbar";
import Footer from "./pages/Footer";
import DataTable from "./pages/DataTable";
import ViewDataDetails from "./pages/ViewDataDetails";
import EditDataModal from "./pages/EditDataModal";
import AddDataModal from "./pages/AddDataModal";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Fetch 20 records from DummyJSON API
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then((res) => res.json())
      .then((resData) => {
        setData(resData.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);
// Add product handler 
const handleAddProduct = (newProduct) => {

  const maxId = data.length > 0 ? Math.max(...data.map((item) => item.id)) : 0;
  const productWithNextId = { ...newProduct, id: maxId + 1 };

  // [...data, productWithNextId] 
  setData([...data, productWithNextId]);
  setIsAddModalOpen(false);
};
  // Delete handler
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setData(data.filter((item) => item.id !== id));
    }
  };

  // Update handler
  const handleUpdate = (updatedItem) => {
    setData(
      data.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
    );
    setEditingItem(null);
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <div className="content-header">
          <div>
            <h2>Product Data Management</h2>
            <p>
              Total Records: <strong>{data.length}</strong>
            </p>
          </div>
          <button
            className="btn btn-save"
            onClick={() => setIsAddModalOpen(true)}
          >
            ➕ Add New Product
          </button>
        </div>

        {loading ? (
          <div className="loader">Loading 20 records from DummyJSON API...</div>
        ) : (
          <DataTable
            data={data}
            onView={(item) => setSelectedItem(item)}
            onEdit={(item) => setEditingItem(item)}
            onDelete={handleDelete}
          />
        )}
      </main>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <AddDataModal
          onAdd={handleAddProduct}
          onClose={() => setIsAddModalOpen(false)}
        />
      )}

      {/* View Details Modal */}
      {selectedItem && (
        <ViewDataDetails
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}

      {/* Edit Modal */}
      {editingItem && (
        <EditDataModal
          item={editingItem}
          onSave={handleUpdate}
          onClose={() => setEditingItem(null)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
