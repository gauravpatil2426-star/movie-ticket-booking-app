import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import BannerData from "./BannerData";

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

export default function BannerSlider() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    return (
        <div className="container-1 mt-2">
           

            <Slider {...settings}>
                {BannerData.map((banner) => (
                    <div key={banner.id}>
                        <img
                            src={banner.image}
                            alt={banner.alt}
                            className="slider-img"
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
}