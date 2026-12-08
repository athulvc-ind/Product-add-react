import ProductForm from "../Components/ProductForm";
import "./AddProduct.css";

function AddProduct({ onAddProduct }) {
  return (
    
    <section className="product-panel">
      <h1>Add a product</h1>
      <ProductForm onAddProduct={onAddProduct}  />
      
    </section>
    
  );
}

export default AddProduct;