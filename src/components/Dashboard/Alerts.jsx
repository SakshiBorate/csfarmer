import React from "react";

export default function Alerts() {
  const alerts = [
    "⚠️ Soil moisture low — irrigation suggested!",
    "🔥 Temperature high — ensure shade for crops!"
  ];

  return (
    <div className="alerts">
      <h3>Active Alerts</h3>
      <ul>
        {alerts.map((alert, index) => (
          <li key={index}>{alert}</li>
        ))}
      </ul>
    </div>
  );
}
