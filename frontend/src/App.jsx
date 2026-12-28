import React, { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      setMessage(
        response.ok
          ? `Login successful! Welcome ${username}`
          : data.message
      );
    } catch (error) {
      setMessage('Backend connection failed!');
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="login-card">
        <h1>Javeria Cloud Portal</h1>
        <p>Welcome Back! Login to Continue</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Please Wait...' : 'Login'}
          </button>
        </form>

        <p>{message}</p>
        <footer>MERN Stack | Docker | AWS Cloud</footer>
      </div>
    </div>
  );
}

export default App;
