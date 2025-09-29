import AboutMe from "../AboutUs/AboutMe"
import Banner from "../AboutUs/Banner"
import About from "../AboutUs/AboutUs"
import Deliver from "../AboutUs/Deliver"
import Team from "../AboutUs/Team"
import Testimonials from "../AboutUs/Testimonail"
import CompanyLogo from "../AboutUs/companyLogo"

const AboutUs = () => {
  return (
    <div>
      <Banner />
      <AboutMe />
      <About />
      <Deliver />
      <Team />
      <Testimonials/>
      <CompanyLogo/>
    </div>
  )
}

export default AboutUs