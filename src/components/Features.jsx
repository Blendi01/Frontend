import React from "react";
import "./Features.css";
import myImage from "../assets/Mockup@2x.png";

const Features = () => {
  return (
    <div className="features">
      <div className="features-left">
        <img src={myImage} alt="Laptop Mockup" />
      </div>

      <div className="features-right">
        <h4>We Create Something New</h4>
        <p className="description">
          We have created a new product that will help designers, developers and
          companies create websites for their startups quickly and easily.
        </p>

        <div className="features-info">
          <div className="feature-box">
            <p className="title">30 NEW FEATURE PAGES</p>
            <p className="text">
              Startup Framework contains components and complex blocks which can easily.
            </p>
          </div>

          <div className="feature-box">
            <p className="title">USEFUL SYMBOL COMPONENTS</p>
            <p className="text">
              Samples will show you the feeling on how to play around using the components.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
