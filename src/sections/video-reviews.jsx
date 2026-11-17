"use client";
import Link from "next/link";
import { Suspense } from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function VideoReviews(){
    return(
        <section className="videoReviews">
            <div className="row">
                <div className="col col-30">
                    <div className="headingwrap">
                        <h2>See Side Routes<br />in Action</h2>
                        <Link href="/reviews/" className="btn btn_primary">View All</Link>
                    </div>
                    <p>See the experiences through the eyes of our guests. Watch their real moments, stories, and reactions from the tours and discover what makes Side Routes worth exploring.</p>
                </div>
                <div className="col">
                    <Suspense fallback={"loading"}>
                        <Swiper
                            modules={[Autoplay]}
                            slidesPerView={1.2}
                            spaceBetween={15}
                            loop={true}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            breakpoints={{768: {slidesPerView: 3,},}}>
                                <SwiperSlide>
                                    <video poster="" muted loop playsInline preload="metadata">
                                        <source src="https://sideroutes.com/wp-content/uploads/2026/04/d7c89e1d-fc51-4516-b89f-a063baa4a481.mp4"></source>
                                    </video>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <video poster="" muted loop playsInline preload="metadata">
                                        <source src="https://sideroutes.com/wp-content/uploads/2026/04/testimonial.mp4"></source>
                                    </video>                                        
                                </SwiperSlide>
                                <SwiperSlide>
                                    <video poster="" muted loop playsInline preload="metadata">
                                        <source src="https://sideroutes.com/wp-content/uploads/2026/04/131675f8-a976-431b-865f-d8b5a72e1922.mp4"></source>
                                    </video>                                        
                                </SwiperSlide>
                        </Swiper>
                    </Suspense> 
                </div>
            </div>
        </section>
    );
}