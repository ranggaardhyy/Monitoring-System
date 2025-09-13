import express from "express";
import { addStat, getStatsByAgent } from "../models/statModel.js";

const router = express.Router();

// GET stats by agentId (query param atau route param)
router.get("/:agentId", async (req, res) => {
  try {
    const stats = await getStatsByAgent(req.params.agentId);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new stat
router.post("/", async (req, res) => {
  const { agentId, cpu, ram, screenshot } = req.body;
  try {
    const stat = await addStat(agentId, cpu, ram, screenshot);
    res.json(stat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
