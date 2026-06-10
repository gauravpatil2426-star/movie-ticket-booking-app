import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Movielist from "./Movielist";
import ShowSlots from "./ShowSlots";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = Movielist.find(
    (m) => m.id.toString() === id
  );

  if (!movie) {
    return <h2>Movie Not Found</h2>;
  }


  const isSlotFull = (slotTime) => {
    let data = sessionStorage.getItem(
      `bookedSeats_${id}_${slotTime}`
    );

    if (!data) return false;

    return JSON.parse(data).length >= 100;
  };

  return (
    <div className="booking-container">

      <div className="cinema-row">

        {/* CINEMA INFO */}
        <div className="movie-header">

          <div className="movie-info">
            <h2>{movie.title}</h2>


            <p className="movie-type">
              {movie.type || movie.genre }
            </p>
          </div>

        </div>

        {/* SLOTS */}
        <div className="slots-section">
          <div className="slots-row">

            {ShowSlots.map((slot) => (
              <div
                key={slot.id}
                className={`slot-card ${isSlotFull(slot.time) ? "slot-full" : ""
                  }`}
                onClick={() =>
                  navigate(
                    `/seat-booking/${id}/${slot.time}`
                  )
                }
              >
                <div className="slot-time">
                  {slot.time}
                </div>

                <div className="slot-type">
                  {isSlotFull(slot.time)
                    ? "FULL"
                    : "AVAILABLE"}
                </div>
              </div>
            ))}

          </div>

          <p className="cancel-text">
            Cancellation available
          </p>
        </div>

      </div>

    </div>
  );
}