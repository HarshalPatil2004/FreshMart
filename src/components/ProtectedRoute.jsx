// File: src/components/ProtectedRoute.jsx
// EN: Route guard component that restricts nested routes to authenticated users only.
// HI: Route guard component jo nested routes ko sirf logged-in users ke liye allow karta hai.

// EN: Import React, React Router navigation/outlet helpers, and the custom useAuth hook.
// HI: React, Navigate/Outlet components, aur custom useAuth hook import kar rahe hain.
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext'

// EN: Checks whether a user is logged in; renders child routes or redirects to /login.
// HI: Check karta hai ki user logged in hai ya nahi; agar hai to child routes dikhata hai warna /login par redirect karta hai.
const ProtectedRoute = () => {
  // EN: Read current authenticated user from AuthContext.
  // HI: AuthContext se current logged-in user le rahe hain.
  const { user } = useAuth();

  // EN: Render matched nested route via Outlet if authenticated; otherwise redirect to login.
  // HI: User logged in ho to Outlet render karta hai, warna login page par replace redirect karta hai.
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

// EN: Export ProtectedRoute as the default export.
// HI: ProtectedRoute ko default export kar rahe hain.
export default ProtectedRoute;