import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import JoinModal from "./JoinModal";

export default function Navbar() {
  const location = useLocation();
  const active = (path) => (location.pathname === path ? "active" : "");

  const[isModalOpen, setIsModalOpen]= useState(false);
  return (
    <>
    <header className="navbar">
      <div className="nav-left">
        <div className="logo">🏋️‍♂️ Kalium</div>
      </div>

      <nav className="nav-center">
        <Link className={active("/")} to="/">Home</Link>
        <Link className={active("/classes")} to="/classes">Classes</Link>
        <Link className={active("/membership")} to="/membership">Membership</Link>
        <Link className={active("/shop")} to="/shop">Shop</Link>
        <Link className={active("/blog")} to="/blog">Blog</Link>
        <Link className={active("/contact")} to="/contact">Contact</Link>

      </nav>

      <div className="nav-right">
        <button className="btn join" onClick={() => setIsModalOpen(true)}>Join Now</button>
      </div>
    </header>
    
    <JoinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
