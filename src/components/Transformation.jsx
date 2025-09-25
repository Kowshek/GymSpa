import React from "react";

const Transformation = () => {
  return (
    <section id="transformation" className="section">
      <div className="container">
        <div className="section-title reveal">
          <h2 className="h2">Transformation Stories</h2>
          <p className="lead">
            Dedication, consistency and the right coaching — real people, real
            results.
          </p>
        </div>

        <div className="transforms-grid reveal">
          <div className="transform-card">
            <img src="/assets/images/transform1.jpg" alt="before after 1" />
            <div className="transform-caption">6 months — Focused training</div>
          </div>
          <div className="transform-card">
            <img src="/assets/images/transform2.jpeg" alt="before after 2" />
            <div className="transform-caption">
              8 months — Strength & Confidence
            </div>
          </div>
          {/* <div className="transform-card">
<img src="/assets/images/transform3.jpg" alt="before after 3" />
<div className="transform-caption">12 months — Personalised plan</div>
</div> */}
        </div>
      </div>
    </section>
  );
};

export default Transformation;
