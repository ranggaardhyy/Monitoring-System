import express from "express";
import { createOrUpdateAgent, getAgents } from "../models/agentModel.js";


const router = express.Router();

router.post("/", async (req, res) => {
  const { hostname, username, ip } = req.body;
  try {
    const agent = await createOrUpdateAgent(hostname, username, ip);
    res.json(agent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const agents = await getAgents();
    res.json(agents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
