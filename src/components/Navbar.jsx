import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); //not smooth either, just jumps fix that
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <a href="#hero" onClick={(e) => handleNav(e, "hero")}>
            GYM FITNESS
          </a>
        </div>

        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#hero" onClick={(e) => handleNav(e, "hero")}>
            Home
          </a>
          <a
            href="#transformation"
            onClick={(e) => handleNav(e, "transformation")}
          >
            Transformation
          </a>
          <a href="#pricing" onClick={(e) => handleNav(e, "pricing")}>
            Pricing
          </a>
          <a href="#timing" onClick={(e) => handleNav(e, "timing")}>
            Timing
          </a>
          <a href="#location" onClick={(e) => handleNav(e, "location")}>
            Location
          </a>
          <a href="#contact" onClick={(e) => handleNav(e, "contact")}>
            Contact
          </a>
        </div>

        <div className="hamburger" onClick={() => setOpen(!open)} aria-hidden>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
          >
            <path d="M3 6h18M3 12h18M3 18h18"></path> 
          </svg> 
        </div> 
      </div>
    </nav> //understand the path thing
  );
};

export default Navbar;
