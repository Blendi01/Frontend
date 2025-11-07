import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <header className="navbar">
        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Blog</li>
          <li>🌐</li>
          <li>Be</li>
        </ul>
      </header>

      <div className="home-content">
        <h1>Forget About Code</h1>
        <p>
          Startup Framework gives you complete freedom over your creative process —
          you don’t have to think about any technical aspects. There are no limits
          and absolutely no coding.
        </p>
      </div>
      <div className="home-button">
        <button className="h-button">Create an Account</button>
      </div>
    </div>
  );
}
