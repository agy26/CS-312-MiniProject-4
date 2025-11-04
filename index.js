import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const backendUrl = 'http://localhost:5000';

  const register = async () => {
    try {
      const res = await fetch(`${backendUrl}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage('Failed to connect to server');
    }
  };

  const login = async () => {
    try {
      const res = await fetch(`${backendUrl}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage('Failed to connect to server');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Blog App</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <br /><br />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <br /><br />
      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>
      <p>{message}</p>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
