import { useState } from "react";
import { Link } from "react-router-dom";
import "./ProductList.css";


function ProductList({ products, onDeleteProduct, onUpdateProduct }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  function startEditing(product, index) {
    setEditingIndex(index);
    setEditForm({
      name: product.name,
      price: String(product.price),
      description: product.description,
    });
  }


  function handleEditSubmit(event, index) {
    event.preventDefault();
    onUpdateProduct(index, {
      name: editForm.name.trim(),
      price: editForm.price.trim(),
      
     description: editForm.description.trim(),
    });
    setEditingIndex(null);
  }

  function handleDelete(index) {
    setEditingIndex(null);
    onDeleteProduct(index);
  }

  return (
    <section className="product-panel">
      <h1>Products</h1>
      <Link className="product-list-add-button" to="/">
        Add Product
      </Link>
      {products.length === 0 ? (
        <p className="products-empty">No products have been added yet.</p>
      ) : (
        <ul className="product-card-grid">
            
          {products.map((product, index) => (
            <li className="product-card" key={`${product.name}-${index}`}>
              {editingIndex === index ? (
                <form
                  className="product-edit-form"
                  onSubmit={(event) => handleEditSubmit(event, index)}
                >
                  <label>
                    Product name
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(event) =>
                        setEditForm({ ...editForm, name: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label>
                    Price
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={editForm.price}
                      onChange={(event) =>
                        setEditForm({ ...editForm, price: event.target.value })
                      }
                      required
                    />
                  </label>
                  <label>
                    Description
                    <input
                      type="text"
                      value={editForm.description}
                      onChange={(event) =>
                        setEditForm({
                          ...editForm,
                          description: event.target.value,
                        })
                      }
                    />
                  </label>
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingIndex(null)}>
                    Cancel
                  </button>
                  <Link to={`/products/${index}`} className="view-btn">
  View Details
</Link>
                </form>
              ) : (
                <>
                  <h2 className="product-card-name">{product.name}</h2>
                  {product.description && (
                    <p className="product-card-description">
                      {product.description}
                    </p>
                  )}
                  <p className="product-card-price">
                    ${Number(product.price).toFixed(2)}
                  </p>
                  <button
                    className="product-card-edit"
                    type="button"
                    onClick={() => startEditing(product, index)}
                  >
                    Edit
                  </button>
                  <button
                    className="product-card-delete"
                    type="button"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                  <Link
                    to={`/products/${index}`}
                    className="product-card-view"
                  >
                    View Details
                  </Link>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ProductList;
