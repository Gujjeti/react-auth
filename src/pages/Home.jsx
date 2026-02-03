import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Home() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Welcome to React Auth</h1>
      <p className="lead">
        A small, scalable React app with authentication so you can learn how it works.
      </p>
      {user ? (
        <p>
          You’re signed in as <strong>{user.email}</strong>.{' '}
          <Link to="/dashboard">Go to Dashboard</Link>
        </p>
      ) : (
        <p>
          <Link to="/login">Log in</Link> or <Link to="/register">register</Link> to see protected content.
        </p>
      )}
    </div>
  );
}
