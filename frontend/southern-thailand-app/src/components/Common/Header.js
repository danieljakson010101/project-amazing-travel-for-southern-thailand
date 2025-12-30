import React from "react";
import { Link } from "react-router-dom";
import "./Common.css";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          <i className="fas fa-umbrella-beach"></i>
          <span className="ms-2">Amazing Southern Thailand</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="fas fa-home"></i> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/list-attraction">
                <i className="fas fa-list"></i> All Attractions
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/create-attraction">
                <i className="fas fa-plus-circle"></i> Add Attraction
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}