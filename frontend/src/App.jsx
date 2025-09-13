import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AgentDetail from "./pages/AgentDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/agent/:id" element={<AgentDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
