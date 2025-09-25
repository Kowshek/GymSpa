import React from "react";

const ClockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="#d6d0c4"
    strokeWidth="1.6"
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      strokeLinecap="round"
      strokeLinejoin="round"
    ></circle>
    <path d="M12 7v6l4 2" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const Timing = () => {
  return (
    <section id="timing" className="section">
      <div className="container reveal">
        <div className="section-title">
          <h2 className="h2">Opening Hours</h2>
          <p className="lead">We keep flexible hours to fit your schedule.</p>
        </div>

        <div className="timings">
          <div className="time-row">
            <ClockIcon />{" "}
            <div>
              <strong>Mon–Sat:</strong> 5 AM – 10 PM
            </div>
          </div>
          <div className="time-row">
            <ClockIcon />{" "}
            <div>
              <strong>Sunday:</strong> 6 AM – 2 PM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timing;
