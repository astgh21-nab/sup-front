import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./layout/Sidebar";
import TopBar from "./layout/TopBar";

import TicketsPage from "./ticketcomponents/TicketsPage";
import Dashboard from "./admincomponents/AdminDashboard";
import Projects from "./projectcomponents/Projects";
import LoginPage from "./authcomponents/Login";

// ProtectedRoute inside App.js
function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);

  return (
    <Router>
      <Routes>
        {/* Login route */}
        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/tickets" replace /> : <LoginPage onLogin={handleLogin} />
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Tickets */}
        <Route
          path="/tickets"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Layout>
                <TicketsPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Projects */}
        <Route
          path="/projects"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Layout>
                <Projects />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Default redirect to /tickets if logged in, else login */}
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/tickets" replace /> : <Navigate to="/login" replace />}
        />

        {/* 404 page */}
        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

// Layout component for TopBar + Sidebar
function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <TopBar />
        <div style={{ padding: "24px" }}>{children}</div>
      </div>
    </div>
  );
}

export default App;




