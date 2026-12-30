
import React from "react";
import "./Loader.css";

function Loader({ message = "Loading, please wait..." }) {
  return (
    <div className="loader-container">
      <div className="loader-card">

        {/* Logo */}
        <div className="loader-logo">
          B
        </div>

        {/* Spinner */}
        <div className="loader-spinner">
          <div className="loader-spinner-inner"></div>
        </div>

        {/* Brand Name */}
        <h2 className="loader-title">
          Bexford <span>Business Hub</span>
        </h2>

        {/* Loading Message */}
        <p className="loader-message">
          {message}
        </p>

        {/* Loading Dots */}
        <div className="loader-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <small className="loader-footer">
          Please wait while we prepare everything for you.
        </small>

      </div>
    </div>
  );
}

export default Loader;
