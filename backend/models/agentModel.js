import { pool } from "../db.js";

export async function createOrUpdateAgent(hostname, username, ip) {
  const res = await pool.query(
    `INSERT INTO agents (hostname, username, ip, last_seen)
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT (hostname) DO UPDATE
     SET last_seen = NOW(), username = EXCLUDED.username, ip = EXCLUDED.ip
     RETURNING *`,
    [hostname, username, ip]
  );
  return res.rows[0];
}

export async function getAgents() {
  const res = await pool.query("SELECT * FROM agents ORDER BY last_seen DESC");
  return res.rows;
}
