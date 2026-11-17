"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Team(){
    
    return(
        <section className="team">
            <div className="container">
                <div className="row gap-0">
                    <div className="col">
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
                                >
                                    <SwiperSlide>
                                        <div className="guide">
                                            <Image src="https://sideroutes.com/wp-content/uploads/2026/03/Barcelona-Private-Tour-scaled-1.webp" alt="" width={338} height={440} />
                                            <div className="content">
                                                “I love watching people discover the secrets hidden in the streets they walk every day, and seeing a familiar city through completely new eyes.”                             
                                                <div className="guide_footer">
                                                    <div className="author">
                                                        <div>
                                                            <div className="name">Jennifer Saavedra</div>
                                                            <div className="designation">Rome, Italy</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>                                            
                                        </div>
                                    </SwiperSlide>
                            </Swiper>
                        </Suspense>                        
                    </div>
                    <div className="col col-30">
                        <div className="card">
                            <span className="caption">Meet Our Guides</span>
                            <ul className="meta">
                                <li>Tours<span>102+</span></li>
                                <li>Rating<span>4.9</span></li>
                                <li>Speaks<span>en - es - ca</span></li>                                
                            </ul>
                        </div>
                    </div>                    
                </div>
            </div>
        </section>
    );
}