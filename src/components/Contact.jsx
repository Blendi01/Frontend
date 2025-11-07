import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact">
      <div className="left">
        <h2>Let's Keep in Touch</h2>
        <p className="description">
          We have created a new product that will help designers, developers and
          companies create websites for their startups quickly and easily.
        </p>

        <p>📞 +1 555 505 5050</p>
        <p>✉️ info@designmodo.com</p>
        <p>
          📍 San Francisco, CA560 Bush St & 20th Ave, Apt5 San Francisco, 230909
        </p>
      </div>

      <div className="right">
        <div className="contact-form">
          <form>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="First name" required />
              </div>
              <div className="form-group">
                <label>Budget</label>
                <select>
                  <option>$500</option>
                  <option>$1000</option>
                  <option>$2000</option>
                  <option>$5000+</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Input Field</label>
              <input type="email" placeholder="name@mail.com" required />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea placeholder="Message"></textarea>
            </div>

            <div className="form-footer">
              <label className="checkbox">
                <input type="checkbox" /> Send me a copy
              </label>
              <button type="submit">Send</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
