import React from "react";
import "./Pricingtable.css";

const Pricingtable = () => {
  return (
    <div className="pricingtable">
      <div className="pricing-header">
        <h2>Plans & Pricing</h2>
        <p>
          Startup Framework is free forever — you only pay for custom domain hosting or to export your site.
        </p>
      </div>

      <div className="pricing-cards">
        <div className="card">
          <h3>Starter</h3>
          <div className="price">
            <span className="value">9.99</span>
            <span className="currency">$</span>
          </div>
          <ul>
            <li>✅ 2 GB of space</li>
            <li>✅ 14 days of backups</li>
            <li>✅ Social integrations</li>
            <li>✅ Client billing</li>
            <li>✅ Remote access</li>
            <li>✅ Custom domain</li>
            <li>✅ 24 hours support</li>
            <li>✅ Admin tools</li>
            <li>✅ Collaboration tools</li>
            <li>✅ User management</li>
          </ul>
          <button className="btn">Get Started</button>
        </div>

        <div className="card active">
          <h3>Professional</h3>
          <div className="price">
            <span className="value">19.99</span>
            <span className="currency">$</span>
          </div>
          <ul>
            <li>✅ 2 GB of space</li>
            <li>✅ 14 days of backups</li>
            <li>✅ Social integrations</li>
            <li>✅ Client billing</li>
            <li>✅ Remote access</li>
            <li>✅ Custom domain</li>
            <li>✅ 24 hours support</li>
            <li>✅ Admin tools</li>
            <li>✅ Collaboration tools</li>
            <li>✅ User management</li>
          </ul>
          <button className="btn pink">Get Started</button>
        </div>

        <div className="card">
          <h3>Team</h3>
          <div className="price">
            <span className="value">49.99</span>
            <span className="currency">$</span>
          </div>
          <ul>
            <li>✅ 2 GB of space</li>
            <li>✅ 14 days of backups</li>
            <li>✅ Social integrations</li>
            <li>✅ Client billing</li>
            <li>✅ Remote access</li>
            <li>✅ Custom domain</li>
            <li>✅ 24 hours support</li>
            <li>✅ Admin tools</li>
            <li>✅ Collaboration tools</li>
            <li>✅ User management</li>
          </ul>
          <button className="btn">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Pricingtable;
