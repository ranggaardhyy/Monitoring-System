import React from "react";
import { Link } from "react-router-dom";

/**
 * Komponen AgentCard
 * @param {Object} agent - data agent (host)
 * contoh: { id: 1, name: "Server-1", ip: "192.168.1.10", status: "online" }
 */
function AgentCard({ agent }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 10,
        padding: 16,
        marginBottom: 12,
        backgroundColor: "#fff",
        boxShadow: "0px 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{agent.name}</h3>
      <p>IP: {agent.ip}</p>
      <p>
        Status:{" "}
        <span
          style={{
            color: agent.status === "online" ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {agent.status}
        </span>
      </p>
      <Link to={`/agent/${agent.id}`}>View Details</Link>
    </div>
  );
}

export default AgentCard;
