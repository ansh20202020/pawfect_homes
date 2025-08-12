import React from "react";
import "./navbar.css";
import logo from "./images/pawfecthomes.png";
import { Link } from "react-router-dom";
import { useAuth0 } from '@auth0/auth0-react';

const Navbar = () => {
  const { loginWithRedirect, logout, isAuthenticated, user, getAccessTokenSilently } = useAuth0();

  const handleLogin = async () => {
    await loginWithRedirect();
    const token = await getAccessTokenSilently();
    
    const response = await fetch('http://localhost:4000/store-user', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ user })
    });
    
    if (!response.ok) {
      console.error('Failed to store user data');
    }
  };

  const handleLogout = () => {
    logout({ returnTo: window.location.origin });
  };

  
  const isAdmin = user?.email === 'anshuman302004@gmail.com'; 

  return (
    <div className="navbar-container">
      <div>
        <Link to="/">
          <img className="navbar-logo" src={logo} alt="Logo" />
        </Link>
      </div>
      <div>
        <ul className="navbar-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/pets">Pets</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          
          {isAuthenticated && (
            <>
              <li>
                <Link to="/PostPetForm">Add a new Pawfect member</Link>
              </li>
              {isAdmin && (
                <li>
                  <Link to="/admin">Admin</Link>
                </li>
              )}
            </>
          )}
        </ul>
      </div>
      <div>
        {!isAuthenticated ? (
          <button className="Navbar-button" onClick={handleLogin}>
            Login/Sign-up
          </button>
        ) : (
          <button className="Navbar-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
