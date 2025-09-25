import React from "react";

const Location = () => {
  return (
    <section id="location" className="section">
      <div className="container reveal">
        <div className="section-title">
          <h2 className="h2">Find Us Here</h2>
          <p className="lead">
            Drop by for a free tour or get in touch to book a trial.
          </p>
        </div>

        <iframe
          title="gym-location"
          className="map-frame"
          src="https://www.google.com/maps?q=Chennai%2C%20India&output=embed"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Location;
