import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>No product selected.</h2>
        <button
          onClick={() => navigate("/marketplace")}
          style={{
            marginTop: "10px",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1 style={{ color: "#2e7d32" }}>Checkout</h1>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100px", height: "100px", objectFit: "contain", marginBottom: "10px" }}
      />
      <h3>{product.name}</h3>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>{product.price}</p>
      <button
        onClick={() => alert("✅ Order placed successfully!")}
        style={{
          backgroundColor: "#388e3c",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "10px 20px",
          cursor: "pointer",
          marginTop: "15px",
        }}
      >
        Confirm Order
      </button>
    </div>
  );
}
