import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About SwiftCart</h1>

      <p className="about-intro">
        SwiftCart is a modern e-commerce platform built to deliver a seamless and enjoyable online shopping experience.
        We connect customers with the best products across multiple categories — all at competitive prices.
      </p>

      <div className="about-sections">
        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To become a trusted digital marketplace where shopping is fast,
            secure and affordable for everyone.
          </p>
        </div>

        <div className="about-card">
          <h3>What We Offer</h3>
          <p>
            From electronics and fashion to home essentials,
            SwiftCart brings you high-quality products with secure payment options and fast delivery.
          </p>
        </div>

        <div className="about-card">
          <h3>Customer First</h3>
          <p>
            Your satisfaction matters to us. We offer easy returns, quick customer support
            and smooth order tracking to keep your shopping experience stress-free.
          </p>
        </div>
      </div>

      <p className="about-ending">
        Thank you for choosing SwiftCart. We are thrilled to serve you and continue improving every day!
      </p>
    </div>
  );
};

export default About;
