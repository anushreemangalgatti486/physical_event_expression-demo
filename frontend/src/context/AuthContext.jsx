import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../utils/api";

const AuthContext = createContext(null);
const storageKey = "stadiumops-auth";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(storageKey));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(`${storageKey}-user`);
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (token) {
      localStorage.setItem(storageKey, token);
    } else {
      localStorage.removeItem(storageKey);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`${storageKey}-user`, JSON.stringify(user));
    } else {
      localStorage.removeItem(`${storageKey}-user`);
    }
  }, [user]);

  const login = async (credentials) => {
    setLoading(true);
    setError("");
    try {
      const response = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials)
      });
      setToken(response.token);
      setUser(response.user);
      return response.user;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setError("");
  };

  const value = useMemo(() => ({ token, user, login, logout, loading, error, isAuthenticated: Boolean(token) }), [token, user, loading, error]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
