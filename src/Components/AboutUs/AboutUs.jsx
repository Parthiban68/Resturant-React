import { lemon } from "../../assets/Image/Image";
import HeroButton from "../Buttons/HeroButton";
import { FiCheckCircle } from "react-icons/fi";

const points = [
  "Nutritionist-planned, chef-crafted menus",
  "Locally sourced, seasonal ingredients",
  "No preservatives or artificial additives",
  "Eco-friendly packaging, always",
];

function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div className="relative" data-aos="fade-right">
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-accent/25 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
            <div className="relative bg-brand-50 rounded-[2.5rem] p-10 lg:p-14">
              <img
                src={lemon}
                alt="Fresh citrus ingredients"
                className="w-full max-w-[360px] mx-auto drop-shadow-xl"
              />
              <div className="absolute -bottom-5 right-8 bg-white rounded-2xl shadow-card px-6 py-4">
                <p className="font-display text-3xl font-bold text-brand">8+</p>
                <p className="text-sm text-muted mt-0.5">Years of freshness</p>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="100">
            <p className="section-label mb-4">About us</p>
            <h2 className="section-title">
              We believe healthy eating should be{" "}
              <span className="text-brand italic">simple.</span>
            </h2>
            <p className="mt-6 text-muted text-lg leading-relaxed">
              GoodFood started with a simple idea: everyone deserves access to
              fresh, delicious meals without the hassle. We partner with local
              growers and talented chefs to bring you food that nourishes your
              body and delights your taste buds.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              From our kitchen to your table, every meal is prepared with care,
              transparency, and a commitment to quality you can taste.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FiCheckCircle className="text-brand text-lg mt-0.5 flex-shrink-0" />
                  <span className="text-ink text-[15px]">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <HeroButton>Order Now</HeroButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
