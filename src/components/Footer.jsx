import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} Gym Fitness. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
