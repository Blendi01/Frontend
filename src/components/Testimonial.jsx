import React from "react";
import "./Testimonial.css";
import Foto3 from "../assets/Mask (2).jpg";
import Foto2 from "../assets/Mask (3).jpg";
import Foto1 from "../assets/Mask (1).jpg";
import Foto from "../assets/Mask.jpg";

const Testimonial = () => {
  return (
    <div className="testimonial">
      <h2>Our Happy Clients</h2>
      <div className="cards">
        <div className="card0">
          <img src={Foto3} alt="Client1" />
          <p>
            Get a fully retina ready site when you build with Startup Framework.
            Websites look sharper and more gorgerous on devices with retina
            display support
          </p>
          <h4>RAYHAN CURRAN</h4>
        </div>
        <div className="card1">
          <img src={Foto2} alt="Client2" />
          <p>The most important part of the Startup Framework is the samples</p>
          <h4>GENE WHITFIELD</h4>
        </div>
        <div className="card2">
          <img src={Foto1} alt="Client3" />
          <p>
            As a business targeting high net worth individuals, we were looking
            for a slick, cool and mini-malistic design for our website{" "}
          </p>
          <h4>KAYLEY FRAME</h4>
        </div>
        <div className="card3">
          <img src={Foto} alt="Client4" />
          <p>
            Ive built my website with Startup just in one day, and it was
            ready-to-go.
          </p>
          <h4>ALLAN KIM</h4>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
