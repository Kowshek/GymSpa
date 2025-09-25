import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹999 / month",
      features: ["Access to gym floor", "24/6 hours"],
    },
    {
      name: "Standard",
      price: "₹1499 / month",
      features: ["Gym + Trainer support", "Monthly check-ins"],
    },
    {
      name: "Premium",
      price: "₹2499 / month",
      features: ["Personal trainer", "Diet plan", "Priority booking"],
    },
  ];

  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="section-title reveal">
          <h2 className="h2">Membership Plans</h2>
          <p className="lead">
            Choose a plan that matches your goals. Upgrade anytime.
          </p>
        </div>

        <div className="pricing-grid reveal">
          {plans.map((p) => (
            <div key={p.name} className="card">
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <h3 style={{ margin: 0 }}>{p.name}</h3>
                  <div className="price">{p.price}</div>
                </div>
                <div className="card-features">
                  <ul>
                    {p.features.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <button className="join-btn">Join Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
