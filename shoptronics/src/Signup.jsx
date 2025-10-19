import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserStore from './store/UserStore';

function Signup() {
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const { setUserData } = UserStore();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

  
    setUserData({ name, pass });

    alert('Signup successful! You can now log in.');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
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
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;

