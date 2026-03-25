import React, { useState, useEffect } from "react";
import { Dashboard } from "./components/Dashboard";
import { LoginForm } from "./components/LoginForm";
import styles from "./App.module.css";

interface AuthState {
  isAuthenticated: boolean;
  user: { name: string; role: string } | null;
  token: string | null;
}

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
  });

  useEffect(() => {
    const stored = localStorage.getItem("auth_token");
    if (stored) {
      validateToken(stored).then((valid) => {
        if (!valid) localStorage.removeItem("auth_token");
      });
    }
  }, []);

  const handleLogin = async (email: string, password: string) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const data = await response.json();
      setAuth({ isAuthenticated: true, user: data.user, token: data.token });
      localStorage.setItem("auth_token", data.token);
    }
  };

  if (!auth.isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className={styles.app}>
      <Dashboard user={auth.user!} />
    </div>
  );
};

async function validateToken(token: string): Promise<boolean> {
  const response = await fetch("/api/auth/validate", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.ok;
}

export default App;
