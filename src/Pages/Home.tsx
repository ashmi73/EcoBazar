
import Category from "../component/Category";
import Features from "../component/Features";
import HeroSection from "../component/HeroSection";
import Products from "../component/Products";
import Banner from "../component/Banner";
import HotDeals from "../component/HotDeals";
import SummerSale from "../component/SummerSale";
import FeaturedProducts from "../component/FeaturedProducts";
import LatestNews from "../component/LatestNews";
import Testimonials from "../component/Testimonials";
import CompanyLogo from "../component/companyLogo";
import Instagram from "../component/Instagram";




const Home = () => {
  return (
    <>
    {/* <TopBar/> */}
     {/* <Header/> */}
    <HeroSection/>
    <Features/>
    <Category/>
    <Products/> 
    <Banner/>
    <HotDeals/>
    <SummerSale/>
    <FeaturedProducts/>
    <LatestNews/>
    <Testimonials/>
    <CompanyLogo/>
    <Instagram/>
    
  
    </>
  )
}

export default Home;