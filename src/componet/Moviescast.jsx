import React from "react";
import { useParams } from "react-router-dom";
import Slider from "react-slick";
import Movielist from "./Movielist";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Moviescast() {
  const { id } = useParams();

  const movie = Movielist.find((m) => m.id == id);

  if (!movie) {
    return <h3>Movie Not Found</h3>;
  }

  const settings = {
    dots: false,
    infinite: movie.cast.length > 6,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <div className="container-1">
      <div className="w-60">
        <h3>Cast</h3>

        {movie.cast.length <= 6 ? (
          <div className="cast-wrapper mt-4">
            {movie.cast.map((member) => (
              <div className="cast-card" key={member.id}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="cast-img"
                />

                <h5 className="name-cast">
                  {member.name}
                </h5>

                <p className="role-cast">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <Slider {...settings} className="mt-4">
            {movie.cast.map((member) => (
              <div key={member.id}>
                <div className="cast-card">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="cast-img"
                  />

                  <h5 className="name-cast">
                    {member.name}
                  </h5>

                  <p className="role-cast">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        )}
      </div>
    </div>
  );
}