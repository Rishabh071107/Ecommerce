import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserStore from './store/UserStore';

function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const { login } = UserStore();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(name, password);

    if (success) {
      alert('Login successful!');
      navigate('/'); 
    } else {
      alert('Invalid username or password!');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
