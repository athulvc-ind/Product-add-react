import { useState } from "react";
import { useNavigate } from "react-router-dom";


function ProductForm({ onAddProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    onAddProduct({
      name: name.trim(),
      price: Number(price),
      description: description.trim(),
    });
    setName("");
    setPrice("");
    setDescription("");

    navigate("/products");
  }
 
  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <label htmlFor="product-name">Product name</label>
      <input
        id="product-name"
        name="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />
     
   

      <label htmlFor="product-price">Price</label>
      <input
        id="product-price"
        name="price"
        type="number"
       
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        required
      />

         <label htmlFor="product-description">Description</label>
      <input
        id="product-description"
        name="description"
        type="text"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows="4"
      />
     
      <button type="submit">Add product</button>
    </form>
  );
}

export default ProductForm;