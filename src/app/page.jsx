import Banner from "@/sections/banner";
import Tours from "@/sections/tours";
import WhyChooseUs from "@/sections/why";
import Cities from "@/sections/cities";
import PrivateTour from "@/sections/private-tour";
import Team from "@/sections/team";
import Plan from "@/sections/plan";
import Newsletter from "@/sections/newsletter";
import Testimonials from "@/sections/testimonials";

export default function Home() {
  return (
    <main>
      <Banner />
      <Tours />
      <WhyChooseUs />
      <Cities />
      <PrivateTour />
      <Team />
      <Plan />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
