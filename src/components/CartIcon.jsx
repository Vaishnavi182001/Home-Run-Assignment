import React from "react";
import "./CartIcon.css";

export default function CartIcon({ count }) {
  return (
    <div className="cart-icon">
      🛒
      <span className="cart-count">{count}</span>
    </div>
  );
}
