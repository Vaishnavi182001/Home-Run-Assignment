import React, { useState } from "react";
import products from "./data/products";
import ProductCard from "./components/ProductCard";
import CartIcon from "./components/CartIcon";
import "./App.css";

function App() {
  const [cart, setCart] = useState({});

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="app">
      <CartIcon count={totalItems} />
      <h1>Product Listing</h1>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            cart={cart}
            setCart={setCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
