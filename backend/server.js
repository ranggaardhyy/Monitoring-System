import express from "express";
import cors from "cors";
import path from "path";
import agentRoutes from "./routes/agentRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import multer from "multer";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Upload screenshots
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
app.use("/api/agents", agentRoutes);
app.use("/api/stats", statsRoutes);

// Upload endpoint
app.post("/api/upload", upload.single("screenshot"), (req, res) => {
  res.json({
    success: true,
    file: `/uploads/${req.file.filename}`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
