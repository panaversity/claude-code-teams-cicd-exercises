import React, { useState, useEffect } from "react";
import styles from "./App.module.css";

interface AppState {
  users: User[];
  loading: boolean;
  error: string | null;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    users: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/users");
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        setState({ users: data, loading: false, error: null });
      } catch (err) {
        setState({
          users: [],
          loading: false,
          error: err instanceof Error ? err.message : "Unknown error",
        });
      }
    };

    fetchUsers();
  }, []);

  if (state.loading) {
    return <div className={styles.loading}>Loading users...</div>;
  }

  if (state.error) {
    return <div className={styles.error}>Error: {state.error}</div>;
  }

  return (
    <div className={styles.container}>
      <h1>User Management</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {state.users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
