import React from 'react'
import './navbar.css'
import { useNavigate } from 'react-router-dom';
import { TiShoppingCart } from "react-icons/ti";

const Navbar = () => {
   const navigate = useNavigate();

  function navigateTo(path) {
 
    navigate(path);
  }
  return (
    <header className="nav">
        <div className='logo'>shoptronics</div>
      <ul className="list">
  <li onClick={() => navigateTo('/')}>Home</li>
  <li onClick={() => navigateTo('/cart')}><TiShoppingCart /></li>
  <li onClick={() => navigateTo('/login')}>login</li>
  <li onClick={() => navigateTo('/signup')}>sign up</li>
        
        
      </ul>
    </header>
  )
}

export default Navbar

