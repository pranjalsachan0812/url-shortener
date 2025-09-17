import React, { useState } from 'react';

export default function Admin() {
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const [authorized, setAuthorized] = useState(false);

  const ADMIN_SECRET = 'admin123'; // Replace with your chosen secret

  const handleLogin = (e) => {
    e.preventDefault();
    if (secret === ADMIN_SECRET) {
      setAuthorized(true);
      setError('');
    } else {
      setError('Incorrect secret key');
    }
  };

  if (!authorized) {
    return (
      <div style={{ maxWidth: 400, margin: '4rem auto', fontFamily: 'Segoe UI, sans-serif', textAlign: 'center' }}>
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="Enter Admin Secret"
            value={secret}
            onChange={e => setSecret(e.target.value)}
            style={{ padding: '10px', fontSize: '1rem', width: '100%', marginBottom: '1rem' }}
            aria-label="Admin secret key"
          />
          <button type="submit" style={{ padding: '10px 20px', fontSize: '1rem' }}>
            Login
          </button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2>Admin Dashboard</h2>
      {/* Upcoming: List and manage URLs here */}
    </div>
  );
}
