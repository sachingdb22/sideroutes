"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Cities() {
    const cities = [
        {
            name: "London",
            image: "/london.jpg",
            alt: "London city",
            description: "Historic pubs & city stories",
            link: "/locations/london/",
        },
        {
            name: "Barcelona",
            image: "/barcelona.jpg",
            alt: "Barcelona city",
            description: "Tapas, lanes & local legends",
            link: "/locations/barcelona/",
        },
        {
            name: "Paris",
            image: "/paris.jpg",
            alt: "Paris city",
            description: "After-dark stories & city walks",
            link: "/locations/paris/",
        },
        {
            name: "Rome",
            image: "/rome.jpg",
            alt: "Rome city",
            description: "Food, culture & hands-on experiences",
            link: "/locations/rome/",
        },
        {
            name: "Mexico City",
            image: "/mexicocity.jpg",
            alt: "Mexico City",
            tag: "New Destinations",
            link: "/locations/mexico/",
        },
        {
            name: "Amsterdam",
            image: "/amsterdam.jpg",
            alt: "Amsterdam city",
            link: "/locations/amsterdam/",
        },
    ];

    return (
        <section className="cities">
            <div className="headingwrap">
                <div className="caption">Choose your next city</div>
                <h2>Where will we meet you?</h2>
            </div>

            <Swiper
                modules={[Autoplay]}
                spaceBetween={16}
                slidesPerView={5}
                loop={true}
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                breakpoints={{
                    0: {
                        slidesPerView: 1.2,
                    },
                    576: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 3,
                    },
                    1200: {
                        slidesPerView: 5,
                    },
                }}
                className="cities_grid"
            >
                {cities.map((city) => (
                    <SwiperSlide key={city.name}>
                        <div className="city">
                            <Image
                                src={city.image}
                                alt={city.alt}
                                width={266}
                                height={300}
                                sizes="(max-width: 575px) 85vw, (max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
                            />

                            <div className="content">
                                <div>
                                    <h3>{city.name}</h3>

                                    {city.description && (
                                        <p>{city.description}</p>
                                    )}

                                    {city.tag && (
                                        <span className="tag">{city.tag}</span>
                                    )}
                                </div>

                                <Link
                                    href={city.link}
                                    className="link"
                                    aria-label={`Explore ${city.name}`}
                                />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}