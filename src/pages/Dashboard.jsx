import { useAuth } from '../contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>This page is protected. Only signed-in users can see it.</p>
      <div className="card">
        <p><strong>Logged in as:</strong> {user?.email}</p>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>ID:</strong> <code>{user?.id}</code></p>
      </div>
    </div>
  );
}
