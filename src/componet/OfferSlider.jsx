import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";


import "swiper/css";
import "swiper/css/navigation";

import offers from "./Offerce";

export default function OfferSlider() {
  return (
    <div className="offer-section">
      <div className="container-1">
        <div className="w-60">
          <h2 className="mb-4">Top offers for you</h2>

          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
            }}
          >
            {offers.map((offer) => (
              <SwiperSlide key={offer.id}>
                <div className="promo-banner">

                  {/* Logo */}
                  <div className="logo-box">
                    <img
                      src={offer.icon}
                      alt={offer.title}
                      className="offer-icon"
                    />
                  </div>


                  {/* Content */}
                  <div className="text-box">
                    <h3 className="banner-title">{offer.title}</h3>
                    <p className="banner-subtitle">{offer.subtitle}</p>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}