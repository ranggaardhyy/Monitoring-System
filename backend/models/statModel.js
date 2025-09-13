import { pool } from "../db.js";

export async function addStat(agentId, cpu, ram, screenshot) {
  const res = await pool.query(
    `INSERT INTO stats (agent_id, cpu, ram, screenshot)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [agentId, cpu, ram, screenshot]
  );
  return res.rows[0];
}

export async function getStatsByAgent(agentId, limit = 20) {
  const res = await pool.query(
    `SELECT * FROM stats WHERE agent_id=$1 ORDER BY created_at DESC LIMIT $2`,
    [agentId, limit]
  );
  return res.rows;
}
