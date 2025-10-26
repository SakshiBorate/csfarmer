import React from "react";

export default function ProductList() {
  const products = [
    { id: 1, name: "Tomatoes", price: "₹40/kg" },
    { id: 2, name: "Potatoes", price: "₹30/kg" },
    { id: 3, name: "Cucumbers", price: "₹25/kg" },
  ];

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Marketplace</h2>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              background: "#f0fff0",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              width: "150px",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button
              style={{
                backgroundColor: "#4caf50",
                color: "white",
                border: "none",
                borderRadius: "6px",
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
