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
                    <div className="col col-30">
                        <div className="card">
                            <span>Traveller Reviews</span>
                            <div className="rating"><big>4.9</big><span>/</span>5</div>
                            <div className="stars">★★★★★</div>
                            <p>Based on 1,500+ reviews across Google, Tripadvisor, Viator & GetYourGuide</p>
                            <Link href="/reviews/" className="btn btn_secondry">Read All Reviews</Link>
                        </div>
                    </div>
                    <div className="col">
                        <div className="headingwrap">
                            <h2>What our customers say</h2>
                            <p>Same set itinerary, your own guide and your pace.</p>                            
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
                                breakpoints={{768: {slidesPerView: 2,},}}>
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