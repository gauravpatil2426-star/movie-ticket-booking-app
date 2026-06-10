import React from "react";

export default function Mainheader() {
  return (
    <div className="bg-color border-bottom main-header">
      <div className="container-1">
        <div className="d-flex justify-content-between align-items-center py-2 header-wrapper">

          {/* Left Menu */}
          <div className="menu-left">
            <a href="/" className="items text-decoration-none">
              Movies
            </a>
            <a href="/" className="items text-decoration-none">
              Stream
            </a>
            <a href="/" className="items text-decoration-none">
              Events
            </a>
            <a href="/" className="items text-decoration-none">
              Plays
            </a>
            <a href="/" className="items text-decoration-none">
              Sports
            </a>
            <a href="/" className="items text-decoration-none">
              Activities
            </a>
          </div>

          {/* Right Menu */}
          <div className="menu-right">
            <a href="/" className="items text-decoration-none">
              ListYourShow
            </a>
            <a href="/" className="items text-decoration-none">
              Corporates
            </a>
            <a href="/" className="items text-decoration-none">
              Offers
            </a>
            <a href="/" className="items text-decoration-none">
              Gift Cards
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}