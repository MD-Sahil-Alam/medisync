// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import AuthForm from "./AuthForm";
import Hammy from "./Hammy";
import Home from "./Home";
import Suggestions from "./Suggestions";
import { AnimatePresence } from "framer-motion";
import 'bootstrap/dist/css/bootstrap.min.css';
import UserDashboard from "./UserDashboard";
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthForm/>} />
        <Route path="/chat" element={<Hammy />} />
      <Route path="/userdashboard" element={<UserDashboard/>} />
        <Route path="/suggestions" element={<Suggestions/>} />

        {/* Add more routes here as you build more pages */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;