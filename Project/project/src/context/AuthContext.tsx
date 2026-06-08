import React, { createContext, useContext, useState, useEffect } from "react";

interface AuthContextType {
  isAdmin: boolean;
  isWorker: boolean;
  userRole: "customer" | "admin" | "worker" | null;
  workerId: number | null;
  login: (username: string, password: string) => Promise<"customer" | "admin" | "worker" | null>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>(null!);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // קרא מ-localStorage בעת initialization
  const [isAdmin, setIsAdmin] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const saved = localStorage.getItem("isAdmin");
      return saved === "true";
    } catch {
      return false;
    }
  });

  const [isWorker, setIsWorker] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return localStorage.getItem("isWorker") === "true"; } catch { return false; }
  });

  const [userRole, setUserRole] = useState<"customer" | "admin" | "worker" | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem("userRole");
      return saved as "customer" | "admin" | "worker" | null;
    } catch {
      return null;
    }
  });

  const [workerId, setWorkerId] = useState<number | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const saved = localStorage.getItem("workerId");
      return saved ? Number(saved) : null;
    } catch { return null; }
  });

  // שמור בכל פעם ש-state משתנה
  useEffect(() => {
    try {
      localStorage.setItem("isAdmin", String(isAdmin));
      localStorage.setItem("isWorker", String(isWorker));
      if (userRole) { localStorage.setItem("userRole", userRole); }
      else { localStorage.removeItem("userRole"); }
      if (workerId) { localStorage.setItem("workerId", String(workerId)); }
      else { localStorage.removeItem("workerId"); }
    } catch {}
  }, [isAdmin, isWorker, userRole, workerId]);

  async function login(username: string, password: string): Promise<"customer" | "admin" | "worker" | null> {
    try {
      const res = await fetch("https://localhost:7000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      const role: "customer" | "admin" | "worker" = data.role;
      setIsAdmin(role === "admin");
      setIsWorker(role === "worker");
      setUserRole(role);
      if (role === "worker") setWorkerId(data.id ?? null);
      return role;
    } catch {
      return null;
    }
  }

  function logout() {
    setIsAdmin(false);
    setIsWorker(false);
    setUserRole(null);
    setWorkerId(null);
  }

  return (
    <AuthContext.Provider value={{ isAdmin, isWorker, userRole, workerId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
