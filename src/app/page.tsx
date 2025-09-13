import { FeatureSection } from "../components/landing-page/features";
import Footer from "../components/landing-page/footer";
import HeroSection from "../components/landing-page/hero";
import Navbar from "../components/landing-page/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex-1">
        <HeroSection />
        <FeatureSection />
      </div>
      <Footer />
    </>
  );
}
