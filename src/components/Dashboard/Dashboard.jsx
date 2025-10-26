import React from "react";
import SensorChart from "./SensorChart.jsx";
import Alerts from "./Alerts.jsx";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Farm Monitoring Dashboard</h2>
      <SensorChart />
      <Alerts />
    </div>
  );
}
