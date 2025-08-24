import React, { useState } from "react";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import productsData from "./data/products";

const searchBarWrapperStyle = {
  position: "relative",
  width: "320px",
  margin: "24px 0",
};

const searchBarStyle = {
  width: "100%",
  padding: "12px 40px 12px 16px",
  borderRadius: "10px",
  border: "1px solid #e0e7ef",
  fontSize: "1.05rem",
  outline: "none",
  background: "#f3f6fa",
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  transition: "border 0.2s",
};

const searchIconStyle = {
  position: "absolute",
  right: "14px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "#7b8ca7",
  fontSize: "1.2rem",
  pointerEvents: "none",
};

const appContainerStyle = {
  
  minHeight: "100vh",
  background: "linear-gradient(120deg, #f3f6fa 0%, #eaf0fb 100%)",
  padding: "32px",
  fontFamily: "Segoe UI, Arial, sans-serif",
};

const mainContentStyle = {
  display: "flex",
  gap: "2.5rem",
  alignItems: "flex-start",
  maxWidth: "1200px",
  margin: "0 auto",
};

const cardStyle = {
  background: "#fff",
  borderRadius: "16px",
  boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
  padding: "32px 28px 24px 28px",
  marginBottom: "24px",
};

const headerStyle = {
  fontSize: "2.1rem",
  fontWeight: "600",
  color: "#3a4a6b",
  marginBottom: "18px",
  letterSpacing: "0.5px",
};

export default function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  console.log(cart, "cartcart");
  const addToCart = (product) => {
    let productQty;
    if (cart.find((item) => item.id == product.id)) {
      productQty = { ...product, Qty: product.Qty + 1 };
      let filterData = cart.filter((item) => item.id != product.id);
      setCart([...filterData, productQty]);
    } else {
      productQty = { ...product, Qty: product.Qty };
      setCart([...cart, productQty]);
    }
  };

  const filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  ); // recomputes on every render

  return (
    <div style={appContainerStyle}>
      <div style={mainContentStyle}>
        <div style={{ flex: 1 }}>
          <div style={headerStyle}>Ecommerce Dashboard</div>
          <div style={cardStyle}>
            <div style={searchBarWrapperStyle}>
              <input
                style={searchBarStyle}
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span style={searchIconStyle}>
                <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                  <circle
                    cx="9"
                    cy="9"
                    r="7"
                    stroke="#7b8ca7"
                    strokeWidth="2"
                  />
                  <line
                    x1="15"
                    y1="15"
                    x2="19"
                    y2="19"
                    stroke="#7b8ca7"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>
            <ProductList products={filteredProducts} addToCart={addToCart} />
          </div>
        </div>
        <div
          style={{
            minWidth: "340px",
            maxWidth: "380px",
            position: "sticky",
            top: "20px",
          }}
        >
          <div style={cardStyle}>
            <Cart cart={cart} />
          </div>
        </div>
      </div>
    </div>
  );
}
