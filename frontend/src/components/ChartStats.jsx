import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * Komponen ChartStats
 * @param {Array} data - data statistik (array of objects)
 * contoh: [{ time: "10:00", cpu: 40, memory: 70 }]
 */
function ChartStats({ data }) {
  return (
    <div className="chart-container" style={{ width: "100%", height: 300 }}>
      <h3>System Usage</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="cpu" stroke="#8884d8" name="CPU (%)" />
          <Line
            type="monotone"
            dataKey="memory"
            stroke="#82ca9d"
            name="Memory (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartStats;
