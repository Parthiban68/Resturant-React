import Navbar from "../Navbar/Navbar";
import Hero from "../Hero/Hero";
import Banner from "../Banner/Banner";
import WhyChoose from "../Choose/WhyChoose";
import AboutUs from "../AboutUs/AboutUs";
import Footer from "../Footer/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <Hero />
        <Banner />
        <WhyChoose />
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
