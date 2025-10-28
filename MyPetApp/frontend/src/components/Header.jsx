
import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <Header className="header">
      <div className="logo">My pet, Your pet</div>
      <nav className="nav">
        <a>#Home</a>
        <a>#About</a>
        <a>#How it works</a>
        <button className="contact-btn">Contact Us</button>
      </nav>
    </Header>
  );
};

export default Header;
