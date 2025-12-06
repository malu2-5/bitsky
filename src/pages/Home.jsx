import Banner from "../components/Banner";
import Banner2 from "../components/Banner2";
import BannerScroll from "../components/BannerScroll";
import PopularGames from "../components/PopularGames";
import SubscribeFaqSection from "../components/SubscribeFaqSection";
import SocialMedia from "../components/SocialMedia";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div>
      <Banner />
      <BannerScroll/>
      <Banner2 />
      <PopularGames />
      <SubscribeFaqSection />
      <SocialMedia />
      <Footer/>
    </div>
  );
};

export default Home;
