import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Movielist from "./Movielist";
import { Link } from "react-router-dom";

function NextArrow(props) {
  const { onClick } = props;
  return (
    <div className="custom-arrow next-arrow" onClick={onClick}>
      <FaChevronRight />
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div className="custom-arrow prev-arrow" onClick={onClick}>
      <FaChevronLeft />
    </div>
  );
}

export default function Allmovies() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="container mt-4 position-relative">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Recommended Movies</h2>
        <span className="text-danger" style={{ cursor: "pointer" }}>
          See All ›
        </span>
      </div>
    
      {/* SLIDER */}
      <Slider {...settings}>
        {Movielist.map((movie) => (
          <div key={movie.id} className="px-2">

            <Link
              to={`/movie/${movie.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="movie-card">

                {/* IMAGE */}
                <img
                  src={movie.image}
                  alt={movie.title}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                {/* TITLE */}
                <h5 className="mt-2">{movie.title}</h5>

                {/* GENRE */}
                <p style={{ fontSize: "14px", color: "#666" }}>
                  {movie.genre}
                </p>

              </div>
            </Link>

          </div>
        ))}
      </Slider>

    </div>
  );
}