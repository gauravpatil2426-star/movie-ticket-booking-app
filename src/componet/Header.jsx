import React from "react";
import { IoSearchOutline } from "react-icons/io5";

export default function Header() {
  return (
    <nav className="navbar navbar-light bg-light px-3 py-2">
      <div className="container-fluid header-container">

        {/* Logo */}
        <a className="navbar-brand fw-bold fs-3 m-0" href="#">
          book<span className="text-danger">my</span>show
        </a>

        {/* Search */}
        <form className="search-form">
          <div className="position-relative w-100">
            <IoSearchOutline
              className="position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"
              size={20}
            />

            <input
              className="form-control ps-5"
              type="search"
              placeholder="Search for Movies, Events, Plays, Sports and Activities"
            />
          </div>
        </form>

        {/* Right Side */}
        <div className="right-section">
          <select className="form-select city-select">
            <option>Surat</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>

          <button className="btn btn-danger sign-btn">
            Sign In
          </button>

          <button className="btn menu-btn">
            <i className="bi bi-list fs-2"></i>
          </button>
        </div>

      </div>
    </nav>
  );
}