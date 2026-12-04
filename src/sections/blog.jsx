
"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const blogs = [
    {
        id: 1,
        image: "/blog-1.jpg",
        category: "Barcelona",
        readTime: "4 Min Read",
        title: "Best Barcelona Rooftop Bars: 5 Spots in Different Neighborhoods",
        date: "23 October 2026",
        link: "/blog/best-barcelona-rooftop-bars/",
    },
    {
        id: 2,
        image: "/blog-2.jpg",
        category: "Barcelona",
        readTime: "6 Min Read",
        title: "How To Use Barcelona's Public Transportation: A Beginner's Guide",
        date: "18 October 2026",
        link: "/blog/barcelona-public-transportation/",
    },
    {
        id: 3,
        image: "/blog-3.jpg",
        category: "Barcelona",
        readTime: "5 Min Read",
        title: "What To Expect On A Barcelona Ghost Tour",
        date: "16 October 2026",
        link: "/blog/barcelona-ghost-tour/",
    },
    {
        id: 4,
        image: "/blog-4.jpg",
        category: "Barcelona",
        readTime: "7 Min Read",
        title: "Discover The Best Food Experiences In Barcelona",
        date: "13 October 2026",
        link: "/blog/barcelona-food-tour/",
    },
];

export default function Blog() {
    return (
        <section className="blog">
            <div className="container">

                <div className="headingwrap">
                    <div className="caption">
                        Travel guides & local stories
                    </div>

                    <h2>Latest from the journal.</h2>

                    <p>A little local knowledge for the trip ahead.</p>

                    <Link href="/blog/" className="view_all">
                        View All Articles
                    </Link>
                </div>

                <Swiper
                    spaceBetween={20}
                    slidesPerView={4}
                    grabCursor
                    breakpoints={{
                        0: {
                            slidesPerView: 1.15,
                            spaceBetween: 15,
                        },
                        576: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        768: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1200: {
                            slidesPerView: 4,
                            spaceBetween: 20,
                        },
                    }}
                    className="blog_slider"
                >
                    {blogs.map((blog) => (
                        <SwiperSlide key={blog.id}>
                            <article className="blog_card">

                                <Link
                                    href={blog.link}
                                    className="blog_img"
                                >
                                    <Image
                                        src={blog.image}
                                        alt={blog.title}
                                        width={420}
                                        height={300}
                                        sizes="(max-width: 575px) 85vw, (max-width: 767px) 50vw, (max-width: 1199px) 33vw, 25vw"
                                    />
                                </Link>

                                <div className="blog_content">

                                    <div className="blog_meta">
                                        <span className="cat">
                                            {blog.category}
                                        </span>

                                        <span className="read_time">
                                            {blog.readTime}
                                        </span>
                                    </div>

                                    <h3>
                                        <Link href={blog.link}>
                                            {blog.title}
                                        </Link>
                                    </h3>

                                    <div className="blog_footer">
                                        <span className="date">
                                            {blog.date}
                                        </span>

                                        <Link
                                            href={blog.link}
                                            className="read_story"
                                        >
                                            Read Story <span>›</span>
                                        </Link>
                                    </div>

                                </div>
                            </article>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </section>
    );
}
