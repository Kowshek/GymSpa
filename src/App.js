import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Transformation from "./components/Transformation";
import Pricing from "./components/Pricing";
import Timing from "./components/Timing";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";
import useInView from "./hooks/useInView";

function App() {
  useInView(); // initialize reveal animations

  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Transformation />
        <Pricing />
        <Timing />
        <Location />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
    </div>
  );
}

export default App;
