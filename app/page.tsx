import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import FeaturedCollection from "@/components/landing/FeaturedCollection";
import BrandStory from "@/components/landing/BrandStory";
import Lookbook from "@/components/landing/Lookbook";
import Testimonials from "@/components/landing/Testimonials";
import Newsletter from "@/components/landing/Newsletter";
import Footer from "@/components/landing/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <FeaturedCollection />
      <BrandStory />
      <Lookbook />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
}
