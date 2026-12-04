"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

const cards = [
  {
    eyebrow: "01 / Join a Group",
    title: "Meet Your Fellow Travellers.",
    description:
      "Choose an experience and join a scheduled departure. A good fit for solo trips, couples and friends.",
    cta: "Find a Group Tour",
    href: "/group-tours",
    image: "/story-1.jpg", // put your images in /public/images
    alt: "Two people laughing while holding mixing bowls in a kitchen",
  },
  {
    eyebrow: "02 / Go Private",
    title: "Keep It Just For You.",
    description:
      "Book a tour with your own guide, or tell us what you have in mind for a tailored experience.",
    cta: "Explore private Tour",
    href: "/private-tours",
    image: "/story-2.jpg",
    alt: "Friends enjoying drinks together at a table",
  },
  {
    eyebrow: "03 / Bring the Team",
    title: "Make Time Outside The Office.",
    description:
      "Plan a shared experience for colleagues, clients or a company gathering.",
    cta: "Plan a Team Experience",
    href: "/team-experiences",
    image: "/story-3.jpg",
    alt: "A group of colleagues walking together down a city street",
  },
];

export default function Stories() {
    return(
        <section className="stories">
            <div className="container">
                <div className="headingwrap">
                    <div className="caption">Three ways to explore</div>
                    <h2>Your people. Your kind of day.</h2>
                </div>
                <Suspense>
                    <Swiper 
                        spaceBetween={120}
                        slidesPerView={3}
                    >
                        {cards.map((card) => (
                            <SwiperSlide>
                                <div key={card.eyebrow} className="story_card">
                                    <div className="imagewrap">
                                        <Image src={card.image} alt={card.alt} width={385} height={200} />
                                    </div>
                                    <div className="content">
                                        <div className="eyebrow">{card.eyebrow}</div>
                                        <h4>{card.title}</h4>
                                        <p>{card.description}</p>
                                        <Link href={card.href} className="read_story">
                                            {card.cta} <span>›</span>
                                        </Link>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Suspense>        
            </div>
        </section>
    );
}