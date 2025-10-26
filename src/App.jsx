import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Layout/Header.jsx";
import Sidebar from "./components/Layout/Sidebar.jsx";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import Login from "./components/Auth/Login.jsx";
import Signup from "./components/Auth/Signup.jsx";
import ProductList from "./components/Marketplace/ProductList.jsx";
import AdminDashboard from "./components/Admin/AdminDashboard.jsx";
import Home from "./pages/Home.jsx";

import "./index.css";

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/marketplace" element={<ProductList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
