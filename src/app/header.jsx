"use client";

import { Suspense } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

import "swiper/css";

export default function Header(){
    return(
        <>
        <div className="topbar">
            <div className="container">
                <Suspense fallback="Join the newsletter for 5% OFF">
                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView={1}
                        spaceBetween={20}
                        loop={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            768: {enabled: false,},
                        }}>
                        <SwiperSlide>
                            <ul className="social_links">
                                <li>
                                    <Link href="https://www.facebook.com/people/Side-Routes/61577384977288/" target="_blank" aria-label="Facebook">
                                        <i className="icon-facebook"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.instagram.com/sideroutestours" target="_blank" aria-label="Instagram">
                                        <i className="icon-instagram"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://www.youtube.com/@SideRoutes" target="_blank" aria-label="Youtube">
                                        <i className="icon-youtube"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="https://es.linkedin.com/company/side-routes" target="_blank" aria-label="linkedin">
                                        <i className="icon-linkedin"></i>
                                    </Link>
                                </li>
                            </ul>
                        </SwiperSlide>
                        <SwiperSlide>
                            <p>Join the newsletter for 5% OFF</p>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="trustindex-wrapper">
                                <div data-src="https://cdn.trustindex.io/loader.js?c52a6926383b75007e5678fa420" />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </Suspense>
            </div>
        </div>
        <header>
            <div className="container">
                <Link href="/">
                    <Image src="/logo.svg" alt="Logo" width={189} height={35} />
                </Link>
                <div className="right">
                    <nav>
                        <ul>
                            <li><Link href="/our-tours/">Destinations</Link></li>
                            <li><Link href="/private-tours/">Private Tours</Link></li>
                            <li><Link href="/corporate/">Corperate</Link></li>
                            <li><Link href="/about-us/">About Us</Link></li>
                            <li><Link href="/contact-us/">Contact Us</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
        </>
    );
}