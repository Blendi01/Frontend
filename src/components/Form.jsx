import React, { useState } from "react";
import "./Form.css";

const Form = () => {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <div className="form">
      <div className="left">
        <h2>We solve digital problems with an outstanding creative flare</h2>
        <p className="description">
          We have created a new product that will help designers, developers and
          companies create websites for their startups quickly and easily.
        </p>
      </div>

      <div className="right">
        <div className="login-box">
          <div className="tabs">
            <button
              className={isSignUp ? "active" : ""}
              onClick={() => setIsSignUp(true)}
            >
              SIGN UP
            </button>
            <button
              className={!isSignUp ? "active" : ""}
              onClick={() => setIsSignUp(false)}
            >
              LOGIN
            </button>
          </div>

          <hr className="tab-line" />

          {isSignUp ? (
            <form>
              <input type="email" placeholder="Your email" required />
              <input type="password" placeholder="Your password" required />
              <button type="submit" className="main-btn">
                Create an Account
              </button>
              <div className="divider">
                <span>or</span>
              </div>
              <button type="button" className="twitter-btn">
                Login via Twitter
              </button>
            </form>
          ) : (
            <form>
              <input type="email" placeholder="Your email" required />
              <input type="password" placeholder="Your password" required />
              <button type="submit" className="main-btn">
                Login
              </button>
              <div className="divider">
                <span>or</span>
              </div>
              <button type="button" className="twitter-btn">
                Login via Twitter
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Form;
