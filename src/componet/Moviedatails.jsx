import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Movielist from "./Movielist";
import { FaStar } from "react-icons/fa";
import About from "./About";
import OfferSlider from "./OfferSlider";
import Moviescast from "./Moviescast";

export default function Moviedatails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = Movielist.find(
    (m) => m.id.toString() === id
  );

  if (!movie) {
    return (
      <h2
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Movie Not Found
      </h2>
    );
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${movie.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Dark Overlay */}
        <div
          style={{
            background: "rgba(0,0,0,0.75)",
            width: "100%",
            minHeight: "80vh",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="container">
            <div className="row align-items-center">

              {/* Poster */}
              <div className="col-md-4 text-center mb-3 mb-md-0">
                <img
                  src={movie.image}
                  alt={movie.title}
                  style={{
                    height: "320px",
                    width: "100%",
                    maxWidth: "260px",
                    objectFit: "cover",
                    borderRadius: "18px",
                  }}
                />
              </div>

              {/* Movie Content */}
              <div className="col-md-8 text-white">

                <h1 className="fw-bold">
                  {movie.title}
                </h1>

                {/* Rating Box */}
                <div
                  style={{
                    background: "#111",
                    border: "1px solid #444",
                    borderRadius: "12px",
                    padding: "12px 18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    maxWidth: "500px",
                    marginTop: "15px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <FaStar
                      style={{
                        color: "#ff4d4f",
                        fontSize: "20px",
                      }}
                    />

                    <b>
                      {movie.rating || "8.0/10"} (14K+ Votes)
                    </b>
                  </div>

                  <button
                    className="btn btn-secondary btn-sm"
                  >
                    Rate Now
                  </button>
                </div>

                {/* Movie Info */}
                <p className="mt-3 fs-6">
                  {movie.time} • {movie.genre} • {movie.language}
                </p>

                {/* Tags */}
                <div className="d-flex gap-2 mb-4">
                  <span className="badge bg-secondary">
                    2D
                  </span>

                  <span className="badge bg-secondary">
                    Hindi
                  </span>
                </div>

                {/* Book Ticket Button */}
                <button
                  className="btn btn-danger px-5 py-3"
                  style={{
                    borderRadius: "10px",
                    fontWeight: "600",
                  }}
                  onClick={() =>
                    navigate(`/booking/${movie.id}`)
                  }
                >
                  Book Tickets
                </button>

              </div>
            </div>
          </div>
        </div>
      </div>

      <About />
      <OfferSlider />
      <Moviescast />
    </>
  );
}