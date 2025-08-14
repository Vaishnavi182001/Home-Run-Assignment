import React from "react";
import "./ProductCard.css";

export default function ProductCard({ product, cart, setCart }) {
  const qty = cart[product.id] || 0;
  const maxQty = 20;

  const updateQty = (newQty) => {
    if (newQty > maxQty) {
      alert("Maximum 20 allowed per order. Please place another order if required.");
      return;
    }
    if (newQty <= 0) {
      const updated = { ...cart };
      delete updated[product.id];
      setCart(updated);
    } else {
      setCart({ ...cart, [product.id]: newQty });
    }
  };

  return (
    <div className="product-card">
      <img src={`/assets/${product.image}`} alt={product.name} className="product-img" />
      <h3>{product.name}</h3>
      <p>
        <span className="price">₹{product.price}</span>{" "}
        <span className="mrp">₹{product.mrp}</span>
      </p>

      {qty === 0 ? (
        <button
          className="add-btn"
          onClick={() => updateQty(1)}
        >
          Add
        </button>
      ) : (
        <div className="qty-controls">
          <button onClick={() => updateQty(qty - 5)} disabled={qty <= 0}>{"<<"}</button>
          <button onClick={() => updateQty(qty - 1)} disabled={qty <= 0}>-</button>
          <span>{qty}</span>
          <button onClick={() => updateQty(qty + 1)} disabled={qty >= maxQty}>+</button>
          <button onClick={() => updateQty(qty + 5)} disabled={qty >= maxQty}>{">>"}</button>
        </div>
      )}
    </div>
  );
}
