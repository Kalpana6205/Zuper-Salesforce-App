import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Jobs from "./components/Jobs";
import Technicians from "./components/Technicians";
import JobForm from "./components/JobForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
  <Route path="/callback" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/technicians" element={<Technicians />} />
        <Route path="/create-job" element={<JobForm />} />
      </Routes>
    </Router>
  );
}

export default App;