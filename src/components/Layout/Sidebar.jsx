import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Farmer Panel</h3>
      <ul>
        <li><Link to="/dashboard">📊 Dashboard</Link></li>
        <li><Link to="/marketplace">🛒 Marketplace</Link></li>
        <li><Link to="/admin">⚙️ Admin Panel</Link></li>
      </ul>
    </aside>
  );
}
