import React from "react";
import "./Team.css";
import M1 from "../assets/Member1.png";
import M2 from "../assets/Member2.png";
import M3 from "../assets/Member3.png";
import M4 from "../assets/Member4.png";
import M5 from "../assets/Member5.png";
import Twitter from "../assets/fa-twitter.svg";
import Facebook from "../assets/fa-facebook-square.svg";
import Dribbble from "../assets/fa-dribbble.svg";
import Instagram from "../assets/fa-instagram.svg";
import Skype from "../assets/fa-skype.svg";
import Medium from "../assets/fa-medium.svg";
import Git from "../assets/fa-git.svg";

const Team = () => {
  return (
    <div className="team">
      <div className="team-header">
        <h2>Startup Crew</h2>
        <p>
          The most important part of the Startup Framework is the samples. The
          samples form a set of 25 usable pages you can use as id or you can add
          new blocks from UI Kit.
        </p>
        <div className="team-members">
          <div className="member">
            <img src={M1} alt="Member 1" />
            <h4>Leah Salomon</h4>
            <p>UI Dedigner</p>
            <div className="socials">
              <img src={Twitter} alt="Twitter" />
              <img src={Facebook} alt="Facebook" />
              <img src={Dribbble} alt="Dribbble" />
              <img src={Instagram} alt="Instagram" />
            </div>
          </div>

          <div className="member">
            <img src={M2} alt="Member 2" />
            <h4>Colin Timmone</h4>
            <p>UX Designer</p>
            <div className="socials">
              <img src={Twitter} alt="Twitter" />
              <img src={Dribbble} alt="Dribbble" />
            </div>
          </div>

          <div className="member">
            <img src={M3} alt="Member 3" />
            <h4>Miguel Osborne</h4>
            <p>Front-end Developer</p>
            <div className="socials">
              <img src={Skype} alt="Skype" />
              <img src={Medium} alt="Medium" />
              <img src={Git} alt="Git" />
            </div>
          </div>

          <div className="member">
            <img src={M4} alt="Member 4" />
            <h4>Taylor Simon</h4>
            <p>Product Manager</p>
            <div className="socials">
              <img src={Twitter} alt="Twitter" />
              <img src={Instagram} alt="Instagram" />
            </div>
          </div>
          <div className="member">
            <img src={M5} alt="Member 5" />
            <h4>Steven MacAlister</h4>
            <p>Copyrighter</p>
            <div className="socials">
              <img src={Twitter} alt="Twitter" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
