import React from "react";
import "./Showcase.css";
import Foto1 from "../assets/Mask (4).jpg";
import Foto2 from "../assets/Mask (5).jpg";
import Foto3 from "../assets/Mask (6).jpg";
import Foto4 from "../assets/Mask (7).jpg";

const Showcase = () => {
  return (
    <div className="showcase">
      <div className="showcase-header">
        <h2>Last works</h2>
        <p>View all works</p>
      </div>
      <div className="showcase-content">
        <div className="showcase-card">
          <img src={Foto1} alt="Showcase1" />
          <p>UI KIT</p>
          <h3>Mozart Project</h3>
        </div>
        <div className="showcase-card">
          <img src={Foto2} alt="Showcase2" />
          <p>FRAMEWORK</p>
          <h3>Startup Framework 2.0</h3>
        </div>
        <div className="showcase-card">
          <img src={Foto3} alt="Showcase3" />
          <p>PHOTOS</p>
          <h3>From the Sky</h3>
        </div>
        <div className="showcase-card">
          <img src={Foto4} alt="Showcase4" />
          <p>PICTURES </p>
          <h3>Air Forces</h3>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
