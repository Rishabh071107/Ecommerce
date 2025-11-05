import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserStore from './Store';
import '../Css/signup.css';

function Signup() {
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  
  const { setUserData } = UserStore.getState();
  const navigate = useNavigate();

  const handleSignup = (e) => {
  

  
    setUserData({ name, pass });

    alert('Signup successful! You can now log in.');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <h1 className='hed'>Shoptronics</h1>
      <h2>Signup</h2>
 
        <input
          type="text"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input type="password" placeholder="Password" value={pass}  onChange={(e) => setPass(e.target.value)} required/>
        <input type="Password" placeholder="Confirm password" value={pass}  onChange={(e) => setPass(e.target.value)} required/>
        
        
        I agree to the Terms and Conditions<input type='checkbox'></input>
        <button onClick={handleSignup} type="submit">Signup</button>
     
    </div>
  );
}

export default Signup;

