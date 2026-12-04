"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
export default function Testimonials(){
    return(
        <section className="testimonials">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="headingwrap">
                            <div className="caption">A different side of the city</div>
                            <h2>The stories you wouldn’t find on your own.</h2>
                            <p>Follow local guides through the places they love, from old taverns to neighbourhood tables.</p>                            
                        </div>
                        <Suspense fallback={"loading"}>
                            <Swiper
                                modules={[Autoplay]}
                                slidesPerView={1}
                                spaceBetween={15}
                                loop={true}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                }}
                                breakpoints={{768: {slidesPerView: 2.5,},}}>
                                    <SwiperSlide>
                                        <div className="testimonial">
                                            “We call them side routes — the paths less traveled, the quiet piazzas, the tucked-away viewpoints — and they’re where the magic happens.”
                                            <div className="testimonial_footer">
                                                <div className="author">
                                                    <Image src="google.svg" alt="google" width="40" height="40" />
                                                    <div className="content">
                                                        <div className="name">Jessica R.</div>
                                                        <div className="designation">London, UK</div>
                                                    </div>
                                                </div>
                                                <div className="location">Review on Ghost tour, Barcelona, Spain</div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="testimonial">
                                            “We call them side routes — the paths less traveled, the quiet piazzas, the tucked-away viewpoints — and they’re where the magic happens.”
                                            <div className="testimonial_footer">
                                                <div className="author">
                                                    <Image src="google.svg" alt="google" width="40" height="40" />
                                                    <div className="content">
                                                        <div className="name">Jessica R.</div>
                                                        <div className="designation">London, UK</div>
                                                    </div>
                                                </div>
                                                <div className="location">Review on Ghost tour, Barcelona, Spain</div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                    <SwiperSlide>
                                        <div className="testimonial">
                                            “We call them side routes — the paths less traveled, the quiet piazzas, the tucked-away viewpoints — and they’re where the magic happens.”
                                            <div className="testimonial_footer">
                                                <div className="author">
                                                    <Image src="google.svg" alt="google" width="40" height="40" />
                                                    <div className="content">
                                                        <div className="name">Jessica R.</div>
                                                        <div className="designation">London, UK</div>
                                                    </div>
                                                </div>
                                                <div className="location">Review on Ghost tour, Barcelona, Spain</div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                            </Swiper>
                        </Suspense>                        
                    </div>
                </div>
            </div>
        </section>
    );
}