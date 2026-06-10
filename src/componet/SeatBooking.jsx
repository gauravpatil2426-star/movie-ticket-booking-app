import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function SeatBooking() {
  const { id, slotId } = useParams();

  const createSeats = () => {
    const seats = [];

    for (let i = 1; i <= 60; i++) {
      seats.push({
        id: `G${i}`,
        type: "Gold",
        price: 250,
      });
    }

    for (let i = 1; i <= 20; i++) {
      seats.push({
        id: `P${i}`,
        type: "PLATINUM",
        price: 200,
      });
    }

    for (let i = 1; i <= 20; i++) {
      seats.push({
        id: `S${i}`,
        type: "Silver",
        price: 150,
      });
    }

    return seats;
  };

  const seats = createSeats();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  // Page load hote hi sessionStorage se booked seats lo
  useEffect(() => {
    let data = sessionStorage.getItem(
      `bookedSeats_${id}_${slotId}`
    );

    if (data) {
      setBookedSeats(JSON.parse(data));
    }
  }, [id, slotId]);

  const handleSeatClick = (seat) => {
    if (
      bookedSeats.some((s) => s.id === seat.id)
    ) {
      return;
    }

    const exists = selectedSeats.some(
      (s) => s.id === seat.id
    );

    if (exists) {
      setSelectedSeats(
        selectedSeats.filter(
          (s) => s.id !== seat.id
        )
      );
    } else {
      setSelectedSeats([
        ...selectedSeats,
        seat,
      ]);
    }
  };

  const handleBooking = () => {
    if (selectedSeats.length === 0) {
      alert("Please select seats");
      return;
    }

    // Purani booked seats + nayi selected seats
    let newSeats = [
      ...bookedSeats,
      ...selectedSeats,
    ];

    // State update
    setBookedSeats(newSeats);

    // sessionStorage me save karo
    sessionStorage.setItem(
      `bookedSeats_${id}_${slotId}`,
      JSON.stringify(newSeats)
    );

    // Selected seats clear karo
    setSelectedSeats([]);

    alert("Seats Booked Successfully!");
  };

  const isBooked = (seat) =>
    bookedSeats.some((s) => s.id === seat.id);

  const isSelected = (seat) =>
    selectedSeats.some((s) => s.id === seat.id);

  return (
    <div className="seat-page">
      <h2>Movie ID: {id}</h2>
      <p>Slot: {slotId}</p>

      {/* GOLD */}
      <h3 className="text-center">
        GOLD - ₹250
      </h3>

      <div className="seat-grid">
        {seats
          .filter((s) => s.type === "Gold")
          .map((seat) => (
            <button
              key={seat.id}
              onClick={() =>
                handleSeatClick(seat)
              }
              disabled={isBooked(seat)}
              className={`seat ${isBooked(seat)
                ? "booked"
                : ""
                } ${isSelected(seat)
                  ? "selected"
                  : ""
                }`}
            >
              {seat.id}
            </button>
          ))}
      </div>

      {/* PLATINUM */}
      <h3 className="text-center">
        PLATINUM - ₹200
      </h3>

      <div className="seat-grid">
        {seats
          .filter(
            (s) => s.type === "PLATINUM"
          )
          .map((seat) => (
            <button
              key={seat.id}
              onClick={() =>
                handleSeatClick(seat)
              }
              disabled={isBooked(seat)}
              className={`seat ${isBooked(seat)
                ? "booked"
                : ""
                } ${isSelected(seat)
                  ? "selected"
                  : ""
                }`}
            >
              {seat.id}
            </button>
          ))}
      </div>

      {/* SILVER */}
      <h3 className="text-center">
        SILVER - ₹150
      </h3>

      <div className="seat-grid">
        {seats
          .filter((s) => s.type === "Silver")
          .map((seat) => (
            <button
              key={seat.id}
              onClick={() =>
                handleSeatClick(seat)
              }
              disabled={isBooked(seat)}
              className={`seat ${isBooked(seat)
                ? "booked"
                : ""
                } ${isSelected(seat)
                  ? "selected"
                  : ""
                }`}
            >
              {seat.id}
            </button>
          ))}
      </div>

      {/* Selected Seats */}
      <div className="booking-summary">
        <h3>Selected Seats</h3>

        <p>
          {selectedSeats.length > 0
            ? selectedSeats
              .map((s) => s.id)
              .join(", ")
            : "No Seat Selected"}
        </p>

        <p>
          Total: ₹
          {selectedSeats.reduce(
            (total, seat) =>
              total + seat.price,
            0
          )}
        </p>
      </div>

      {/* Booked Seats */}
      <div className="booking-summary">
        <h3>Booked Seats</h3>

        <p>
          {bookedSeats.length > 0
            ? bookedSeats
              .map((s) => s.id)
              .join(", ")
            : "No Seats Booked"}
        </p>

        <p>
          Total Booked Seats:{" "}
          {bookedSeats.length}
        </p>

        <p>
          Total Collection: ₹
          {bookedSeats.reduce(
            (total, seat) =>
              total + seat.price,
            0
          )}
        </p>
      </div>

      <button
        className="book-btn"
        onClick={handleBooking}
      >
        Book Now
      </button>
    </div>
  );
}