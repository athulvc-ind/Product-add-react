import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import AddProduct from "./Pages/AddProduct";

import ProductList from "./Pages/ProductList";

import "./App.css";

import ProductDetails from "./Components/ProductDetails";

function App() {
  const [products, setProducts] = useState([]);

  function handleAddProduct(product) {
    setProducts((currentProducts) => [
      ...currentProducts,
      product
    ]);
  }

  function handleDeleteProduct(indexToDelete) {
    setProducts((currentProducts) =>
      currentProducts.filter((_, index) => index !== indexToDelete)
    );
  }

  function handleUpdateProduct(indexToUpdate, updatedProduct) {
    setProducts((currentProducts) =>
      currentProducts.map((product, index) =>
        index === indexToUpdate ? updatedProduct : product
      )
    );
  }

  return (
    <BrowserRouter>

      <nav>
        <Link to="/">Add Product</Link>
        <br />
        <Link to="/products">Product List</Link>
      </nav>

      <main className="app">

       

        <Routes>
          <Route
            path="/"
            element={
              <AddProduct onAddProduct={handleAddProduct} />
            }
          />

          <Route
            path="/products"
            element={
              <ProductList
                products={products}
                onDeleteProduct={handleDeleteProduct}
                onUpdateProduct={handleUpdateProduct}
              />
            }
          />

          <Route
            path="/products/:index"
            element={<ProductDetails products={products} />}
          />
        </Routes>
        

      </main>

    </BrowserRouter>
  );
}

export default App;