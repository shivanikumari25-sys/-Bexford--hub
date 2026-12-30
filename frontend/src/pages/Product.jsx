
import React, { useState } from "react";
import "./Product.css";

const initialProducts = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 55000,
    stock: 12,
    description: "High performance business laptop",
  },
  {
    id: 2,
    name: "Office Chair",
    category: "Furniture",
    price: 4500,
    stock: 4,
    description: "Comfortable ergonomic office chair",
  },
  {
    id: 3,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 800,
    stock: 0,
    description: "Wireless optical mouse",
  },
  {
    id: 4,
    name: "Notebook",
    category: "Stationery",
    price: 100,
    stock: 25,
    description: "Premium quality notebook",
  },
];

function Product() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    category: "Electronics",
    price: "",
    stock: "",
    description: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  const getStockStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 5) return "Low Stock";
    return "In Stock";
  };

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const inventoryValue = products.reduce(
    (total, product) =>
      total + Number(product.price) * Number(product.stock),
    0
  );

  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const outOfStock = products.filter(
    (product) => product.stock === 0
  ).length;

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      product.category === categoryFilter;

    const status = getStockStatus(product.stock);

    const matchesStock =
      stockFilter === "All" || status === stockFilter;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter product name");
      return;
    }

    if (formData.price === "" || Number(formData.price) < 0) {
      alert("Please enter a valid price");
      return;
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      alert("Please enter a valid stock quantity");
      return;
    }

    const productData = {
      ...formData,
      name: formData.name.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
    };

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingId
            ? { ...productData, id: editingId }
            : product
        )
      );
    } else {
      const newProduct = {
        ...productData,
        id: Date.now(),
      };

      setProducts((prev) => [...prev, newProduct]);
    }

    closeForm();
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      description: product.description,
    });

    setEditingId(product.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <div className="product-page">

      {/* Header */}
      <div className="product-header">
        <div>
          <h1>Product Management</h1>
          <p>Manage your products and inventory efficiently.</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="product-stats">

        <div className="product-stat-card">
          <div className="stat-icon">📦</div>
          <div>
            <p>Total Products</p>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">📊</div>
          <div>
            <p>Total Stock Units</p>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">⚠️</div>
          <div>
            <p>Low Stock</p>
            <h2>{lowStock}</h2>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">❌</div>
          <div>
            <p>Out of Stock</p>
            <h2>{outOfStock}</h2>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">💰</div>
          <div>
            <p>Inventory Value</p>
            <h2>₹{inventoryValue.toLocaleString("en-IN")}</h2>
          </div>
        </div>

      </div>

      {/* Product Form */}
      {showForm && (
        <div className="product-form-overlay">
          <div className="product-form-card">

            <div className="form-heading">
              <div>
                <h2>
                  {editingId !== null ? "Edit Product" : "Add New Product"}
                </h2>
                <p>Enter your product information below.</p>
              </div>

              <button
                type="button"
                className="close-form-btn"
                onClick={closeForm}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="product-form-grid">

                <div className="product-input-group">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter product name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="product-input-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>Electronics</option>
                    <option>Furniture</option>
                    <option>Stationery</option>
                    <option>Clothing</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="product-input-group">
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="Enter price"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="product-input-group">
                  <label>Stock Quantity *</label>
                  <input
                    type="number"
                    name="stock"
                    placeholder="Enter stock quantity"
                    min="0"
                    step="1"
                    value={formData.stock}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="product-input-group full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    placeholder="Enter product description"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="product-form-actions">
                <button
                  type="button"
                  className="cancel-product-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-product-btn"
                >
                  {editingId !== null ? "Update Product" : "Save Product"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Product Table */}
      <div className="product-table-card">

        <div className="product-table-header">
          <div>
            <h2>All Products</h2>
            <p>View and manage your inventory.</p>
          </div>

          <div className="product-filters">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Furniture">Furniture</option>
              <option value="Stationery">Stationery</option>
              <option value="Clothing">Clothing</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
            >
              <option value="All">All Stock</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>

          </div>
        </div>

        <div className="product-table-wrapper">
          <table className="product-table">

            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id}>

                    <td>
                      <div className="product-name-cell">
                        <strong>{product.name}</strong>
                        <small>{product.description || "No description"}</small>
                      </div>
                    </td>

                    <td>{product.category}</td>

                    <td>₹{Number(product.price).toLocaleString("en-IN")}</td>

                    <td>{product.stock} units</td>

                    <td>
                      <span
                        className={`product-status ${getStockStatus(product.stock)
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {getStockStatus(product.stock)}
                      </span>
                    </td>

                    <td>
                      <div className="product-actions">
                        <button
                          className="edit-product-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-product-btn"
                          onClick={() => handleDelete(product.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-product">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        <div className="product-table-footer">
          Showing {filteredProducts.length} of {products.length} products
        </div>

      </div>

    </div>
  );
}

export default Product;
