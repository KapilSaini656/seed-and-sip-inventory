import React, { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("ss_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("ss_token"));

  useEffect(() => {
    if (user) localStorage.setItem("ss_user", JSON.stringify(user));
    else localStorage.removeItem("ss_user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("ss_token", token);
    else localStorage.removeItem("ss_token");
  }, [token]);

  const login = (payload) => {
    setUser(payload.user);
    setToken(payload.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
  };

  // ✅ NEW: register method
  const register = (name, email, password) => {
    const newUser = {
      name,
      email,
      password,
      isAdmin: false, // default normal user
    };

    setUser(newUser);
    setToken("dummy_token_" + Date.now()); // placeholder token
    localStorage.setItem("ss_user", JSON.stringify(newUser));
    localStorage.setItem("ss_token", "dummy_token_" + Date.now());
  };

  const value = { user, token, login, logout, register };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}
