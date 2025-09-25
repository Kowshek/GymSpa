import React from "react";

const Hero = () => {
  const style = {
    backgroundImage: `url('/assets/images/hero.jpg')`,
  };

  const goToPricing = (e) => {
    e.preventDefault();
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth" }); //have to make it scroll smoothly, not jump to view pricing
  };

  return (
    <header id="hero" className="hero" style={style}>
      <div className="hero-inner container reveal">
        <h1 className="h1">Transform Your Body. Transform Your Life.</h1>
        <p className="lead">
          Modern fitness facility with expert guidance and world-class
          equipment.
        </p>
        <button className="cta" onClick={goToPricing}>
          See Pricing
        </button>
      </div>
    </header>
  );
};

export default Hero;
