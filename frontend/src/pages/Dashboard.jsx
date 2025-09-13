import React, { useEffect, useState } from "react";

function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [stats, setStats] = useState({}); // stats per agent

  useEffect(() => {
    // Fetch agents
    fetch("http://localhost:5000/api/agents")
      .then(res => res.json())
      .then(data => setAgents(data))
      .catch(err => console.error("Error fetching agents:", err));

    // Fetch stats
    fetch("http://localhost:5000/api/stats/1")
      .then(res => res.json())
      .then(data => {
        const statsMap = {};
        data.forEach(s => {
          if (!statsMap[s.agent_id]) statsMap[s.agent_id] = [];
          statsMap[s.agent_id].push(s);
        });
        setStats(statsMap);
      })
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  return (
    <div>
      <h1>Dashboard Monitoring</h1>
      <ul>
        {agents.map(agent => (
          <li key={agent.id}>
            <h3>{agent.hostname} ({agent.username})</h3>
            <p>IP: {agent.ip}</p>
            <p>Last Seen: {new Date(agent.last_seen).toLocaleString()}</p>
            <h4>Stats:</h4>
            <ul>
              {stats[agent.id]?.map(stat => (
                <li key={stat.id}>
                  CPU: {stat.cpu}%, RAM: {stat.ram}%<br />
                  Screenshot: {stat.screenshot && (
                    <img src={stat.screenshot} alt="screenshot" width={200} />
                  )}
                </li>
              )) || <li>No stats yet</li>}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
