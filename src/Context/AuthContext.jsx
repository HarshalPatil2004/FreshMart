// File: src/Context/AuthContext.jsx
// EN: Authentication context managing the logged-in user state and localStorage persistence.
// HI: Authentication context jo logged-in user ka state aur localStorage persistence manage karta hai.

// EN: Import React context and state hooks.
// HI: React se createContext, useContext, aur useState hooks import kar rahe hain.
import React, { createContext, useContext, useState } from 'react';

// EN: Create the AuthContext object shared across the component tree.
// HI: AuthContext object bana rahe hain jo poore app mein auth data share karega.
const AuthContext = createContext();

// EN: Provider component that holds user state and exposes login/logout helpers.
// HI: Provider component jo user state store karta hai aur login/logout functions provide karta hai.
export const AuthProvider = ({ children }) => {
  // EN: Initialize user lazily from localStorage so login persists across page reloads.
  // HI: localStorage se user lazily load karte hain taaki page refresh karne par bhi login bana rahe.
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('loggedInUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // EN: Save user details to localStorage and update React state on login.
  // HI: Login par user data ko localStorage mein save karta hai aur React state update karta hai.
  const login = (userData) => {
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
    setUser(userData);
  };

  // EN: Remove saved user from localStorage and reset React state on logout.
  // HI: Logout par localStorage se user hata deta hai aur React state ko null karta hai.
  const logout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
  };

  // EN: Provide auth state and actions to all wrapped child components.
  // HI: Wrapped child components ko user, login, aur logout values supply karta hai.
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// EN: Custom hook for consuming AuthContext easily in any component.
// HI: Kisi bhi component mein AuthContext aasani se use karne ke liye custom hook.
export const useAuth = () => useContext(AuthContext);

