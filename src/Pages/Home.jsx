import BestSellers from "../Components/BestSellers";
import Hero from "../Components/Hero";
import LatestCollection from "../Components/LatestCollection";
import NewsletterBox from "../Components/NewsletterBox";
import OurPolicy from "../Components/OurPolicy";
import Slider from "../Components/Slider";

export default function Home() {
  return (
    <div>
      <Slider />
      <BestSellers />
      <Hero />
      <LatestCollection />
      <OurPolicy />
      <NewsletterBox />
    </div>
  );
}
