
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails({ products }) {
  const { index } = useParams();
  const productIndex = Number(index);
  const product = Number.isInteger(productIndex)
    ? products[productIndex]
    : undefined;

  if (!product) {
    return (
      <section className="product-details">
        <div className="details-card">
          <h2>Product not found</h2>
          <Link to="/products" className="back-btn">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="product-details">
      <h1>Product Details</h1>

      <div className="details-card">
        <h2>{product.name}</h2>

        <h3>${Number(product.price).toFixed(2)}</h3>

        {product.description && <p>{product.description}</p>}

        <Link to="/products" className="back-btn">
          Back to Products
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;
