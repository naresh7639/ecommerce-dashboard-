import React from "react";

const cardStyle = {
  background: "#f8f9fa",
  borderRadius: "12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
  padding: "16px",
  margin: "12px",
  transition: "box-shadow 0.2s",
  fontFamily: "Segoe UI, Arial, sans-serif"
};

const imgStyle = {
  borderRadius: "8px",
  width: "100%",
  height: "auto",
  marginBottom: "10px"
};

const nameStyle = {
  fontSize: "1.1rem",
  fontWeight: "500",
  color: "#333"
};

const priceStyle = {
  color: "#4e8cff",
  fontWeight: "bold",
  marginTop: "6px"
};
const buttonStyle = {
  background: "#4e8cff",
  color: "#fff",
  fontWeight: "400",
  marginTop: "6px"
};

export default function ProductCard({ product, addToCart }) {
  console.log("Rendered:", product); // Debugging
  return (
    <div style={cardStyle}>
      <img src={product.image} alt={product.name} style={imgStyle} />
      <div style={nameStyle}>{product.name}</div>
      <div>{product.category}</div>
      <div style={priceStyle}>${product.price}</div>
      <div>⭐ {product.rating}</div>
      <button style={buttonStyle} onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
