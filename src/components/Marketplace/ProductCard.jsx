import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleBuy = () => {
    navigate("/checkout", { state: { product } });
  };

  return (
    <div
      style={{
        background: "#f9fff9",
        border: "1px solid #dcdcdc",
        borderRadius: "12px",
        padding: "20px",
        textAlign: "center",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "80px", height: "80px", objectFit: "contain", marginBottom: "10px" }}
      />
      <h3 style={{ color: "#388e3c" }}>{product.name}</h3>
      <p style={{ color: "#555" }}>{product.price}</p>
      <button
        style={{
          backgroundColor: "#4caf50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "8px 16px",
          cursor: "pointer",
          marginTop: "10px",
        }}
        onClick={handleBuy}
      >
        Buy Now
      </button>
    </div>
  );
}
