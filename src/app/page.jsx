import { Suspense } from "react";
import Banner from "@/sections/banner";
import Tours from "@/sections/tours";
import Stories from "@/sections/stories";
import Cities from "@/sections/cities";
import PrivateTour from "@/sections/private-tour";
import Team from "@/sections/team";
import VideoReviews from "@/sections/video-reviews";
import Plan from "@/sections/plan";
import Blog from "@/sections/blog";
import Testimonials from "@/sections/testimonials";

export default function Home() {
  return (
    <main>
      <Banner />
      <Suspense>
        <Cities />
      </Suspense>
      <Tours />
      <Stories />
      <Testimonials />
      <Blog />
    </main>
  );
}
