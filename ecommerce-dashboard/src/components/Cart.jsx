import React from "react";

export default function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div>
      <h2>Cart</h2>
      <p>Total Items: {cart.length}</p>
      <p>Total Price: ${total}</p>
      <ul>
        {cart.map((c, idx) => (
          <li key={idx}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}
