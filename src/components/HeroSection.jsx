import React from "react";
import { Link } from "react-router-dom";
import moneyGif from "../assets/gifMoney.gif";
import "../compCss/HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="text">
          <h1>Manage Your Expenses Easily</h1>
          <p>
            Track your expenses effortlessly, stay on top of your financial
            goals, and develop a clear picture of where your money goes.
          </p>
        </div>
        <div className="image-box">
          <img src={moneyGif} alt="image" width={400} />
        </div>
      </div>

      <div className="heroBtn">
        <Link to="/tracker">
          <button className="hero-btn">Track Your Expense</button>
        </Link>
      </div>
    </section>
  );
}
