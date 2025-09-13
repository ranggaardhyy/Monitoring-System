import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function AgentDetail() {
  const { id } = useParams();
  const [stats, setStats] = useState([]);

  useEffect(() => {
    fetch("/api/stats")
      .then(res => res.json())
      .then(data => setStats(data.filter(s => s.AgentId == id)))
      .catch(err => console.error("Error fetching stats:", err));
  }, [id]);

  return (
    <div>
      <h1>Agent Detail - {id}</h1>
      <ul>
        {stats.map((s, idx) => (
          <li key={idx}>
            CPU: {s.cpuUsage}%, RAM: {s.memoryUsage}%, Disk: {s.diskUsage}%
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AgentDetail;
