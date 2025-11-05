import React from "react";
import "../Css/navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { TiShoppingCart } from "react-icons/ti";
import UserStore from "./Store";

const Navbar = ({ search, setSearch }) => {
  const { isLoggedIn, logout } = UserStore.getState();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuthClick = () => {
    if (isLoggedIn) {
      logout(); 
      alert("You have been logged out.");
      navigate("/login"); 
    } else {
      navigate("/login");
    }
  };

  return (
    <header className="nav">
      <div className="logo" onClick={() => navigate("/")}>shoptronics</div>

      {location.pathname === "/Shopping" && (
        <input
          type="text"
          placeholder="Search products..."
          className="searchbar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      <ul className="list">
        <li onClick={() => navigate("/Home")}>Home</li>
        <li onClick={() => navigate("/cart")}>
          <TiShoppingCart />
        </li>
        <li onClick={handleAuthClick}>
          {isLoggedIn ? "Logout" : "Login"}
        </li>
        <li onClick={() => navigate("/")}>Sign Up</li>
        <li onClick={() => navigate("/Shopping")}>Shopping</li>
      </ul>
    </header>
  );
};

export default Navbar;





