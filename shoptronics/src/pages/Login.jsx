import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserStore from './Store';
import '../Css/login.css';

function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
 
  const { login } = UserStore.getState();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(name, password);

    if (success) {
      alert('Login successful!');
      navigate('/Shopping'); 
    } else {
      alert('Invalid username or password!');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
     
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
        <button onClick={handleLogin}  type="submit">Login</button>
     
    </div>
  );
}

export default Login;
