import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import Ticker from "../components/Ticker";
import FeatureBadges from "../components/FeatureBadges";
import LimitedDrop from "../components/LimitedDrop";
import JoinClub from "../components/JoinClub";

export default function Dashboard() {
  return (
    <div className="bg-[#0b0b0d] text-white">
      <Navbar />
      <Hero />
      <Ticker />
      <FeatureBadges />
     
      <LimitedDrop />
      <JoinClub />
      <Footer />
    </div>
  );
}