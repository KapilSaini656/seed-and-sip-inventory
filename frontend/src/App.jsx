import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Seeds from "./pages/Seeds.jsx";
import Enquiries from "./pages/Enquiries.jsx";
import OrderPage from "./pages/Orders.jsx";     // customer order page
import AdminOrders from "./pages/AdminOrders.jsx"; // NEW admin page
import Register from "./pages/Register.jsx";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function AdminOnly({ children }) {
  const { user } = useAuth();
  return user?.isAdmin ? children : <Navigate to="/dashboard" />;
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        {/* Redirect root to customer order page */}
        <Route path="/" element={<Navigate to="/order" />} />

        {/* Auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Public customer order page */}
        <Route path="/order" element={<OrderPage />} />

        {/* Admin pages (protected) */}
        <Route
          path="/dashboard"
          element={
            <Protected>
              <Dashboard />
            </Protected>
          }
        />
        <Route
          path="/seeds"
          element={
            <Protected>
              <Seeds />
            </Protected>
          }
        />
        <Route
          path="/enquiries"
          element={
            <Protected>
              <Enquiries />
            </Protected>
          }
        />
        <Route
          path="/orders"
          element={
            <Protected>
              <AdminOnly>
                <AdminOrders />
              </AdminOnly>
            </Protected>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
