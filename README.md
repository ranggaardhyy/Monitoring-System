# Monitoring-System

A web-based monitoring system to observe PC agents in real-time. This system consists of a **backend** (Node.js + Express), **frontend** (React + Vite), and **PostgreSQL database**. The agent software on employee PCs sends system stats to the backend, which can be visualized via the frontend dashboard.

---

## Features

- Monitor multiple PC agents simultaneously
- Display CPU usage, RAM usage, and screenshots
- Organized dashboard with agent-specific stats
- Backend API with PostgreSQL storage
- Vite + React frontend for fast and responsive UI
- Tailscale + VNC integration for secure network communication

---

## Project Structure

Monitoring-System/
├── backend/
│ ├── server.js
│ ├── db.js
│ ├── models/
│ │ ├── agentModel.js
│ │ └── statModel.js
│ ├── routes/
│ │ ├── agentRoutes.js
│ │ └── statsRoutes.js
│ └── package.json
├── frontend/
│ ├── src/
│ │ ├── main.jsx
│ │ ├── App.jsx
│ │ └── components/
│ │ └── Dashboard.jsx
│ ├── vite.config.js
│ └── package.json
└── README.md


---

## Prerequisites

- Node.js >= 22
- npm or yarn
- PostgreSQL server
- Optional: Tailscale VPN and VNC for agent networking

---

## Backend Setup

1. Navigate to backend folder:

cd Monitoring-System/backend
Install dependencies:

npm install
Required packages: express, cors, pg, sequelize, multer (if handling uploads)

# Configure PostgreSQL connection in db.js:

const pool = new Pool({
  user: "monitoring_user",
  host: "localhost",
  database: "monitoring",
  password: "yourpassword",
  port: 5432,
});
# Start backend server:

node server.js
Runs on port 5000 by default

# Create necessary tables (if not already):

CREATE TABLE agents (
  id SERIAL PRIMARY KEY,
  hostname VARCHAR(100) UNIQUE,
  username VARCHAR(100),
  ip VARCHAR(50),
  last_seen TIMESTAMP DEFAULT NOW()
);

CREATE TABLE stats (
  id SERIAL PRIMARY KEY,
  agent_id INT REFERENCES agents(id) ON DELETE CASCADE,
  cpu NUMERIC,
  ram NUMERIC,
  screenshot TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

# Frontend Setup
Navigate to frontend folder:

cd Monitoring-System/frontend
Install dependencies:

npm install
Run Vite dev server:

npm run dev
Runs on port 5173 by default

# Make sure vite.config.js has proper proxy to backend:

proxy: {
  '/api': 'http://localhost:5000',
  '/uploads': 'http://localhost:5000'
}
Usage
Open your browser at http://localhost:5173

Dashboard will display all registered agents and their stats

Agents can be added manually in database or via the agent software

Stats and screenshots will appear per agent in the dashboard

Folder Details
backend/models/: Sequelize models for Agents and Stats

backend/routes/: Express routes for API endpoints

frontend/src/components/: React components (Dashboard, etc.)

frontend/vite.config.js: Proxy configuration for API and uploads

Notes
Make sure PostgreSQL user has proper permissions and entries in pg_hba.conf

For development, use dev server (npm run dev) for frontend

For production, build frontend (npm run build) and serve static files via Express or a separate web server

Screenshot paths are served via /uploads/*, ensure folder exists in backend

## Author
boenyydev