/**
 * VIMBA LABS — Home Page
 * Signal Black design: Hero → Featured Products → Why Vimba → Creator → Footer
 */
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyVimba from "@/components/WhyVimba";
import CreatorSection from "@/components/CreatorSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <FeaturedProducts />
      <WhyVimba />
      <CreatorSection />
      <Footer />
    </div>
  );
}
