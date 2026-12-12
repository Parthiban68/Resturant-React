import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";
import TrustStrip from "../TrustStrip/TrustStrip";
import Banner from "../Banner/Banner";
import HowItWorks from "../HowItWorks/HowItWorks";
import WhyChoose from "../Choose/WhyChoose";
import AboutUs from "../AboutUs/AboutUs";
import Plans from "../Plans/Plans";
import Testimonials from "../Testimonials/Testimonials";
import Faq from "../Faq/Faq";
import Footer from "../Footer/Footer";
import CartDrawer from "../Cart/CartDrawer";

function Home() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Banner />
        <HowItWorks />
        <WhyChoose />
        <AboutUs />
        <Plans />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export default Home;
