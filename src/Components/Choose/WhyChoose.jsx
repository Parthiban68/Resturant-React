import { FiTruck, FiHeart, FiSun, FiShield } from "react-icons/fi";

const features = [
  {
    icon: FiSun,
    title: "Fresh & Natural",
    desc: "Seasonal produce from trusted local farms, picked at its peak.",
  },
  {
    icon: FiHeart,
    title: "Made with Care",
    desc: "Chef-crafted recipes balanced by nutritionists, never by compromise.",
  },
  {
    icon: FiTruck,
    title: "Fast Delivery",
    desc: "From our kitchen to your door in under 30 minutes, still fresh.",
  },
  {
    icon: FiShield,
    title: "Quality You Trust",
    desc: "Transparent ingredients, clean labels, and eco-friendly packaging.",
  },
];

function WhyChoose() {
  return (
    <section className="py-20 lg:py-28 bg-brand-50">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p data-aos="fade-up" className="section-label justify-center mb-4">
            Why GoodFood
          </p>
          <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
            Good food, <span className="text-brand italic">good mood.</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-4 text-muted text-lg leading-relaxed"
          >
            We make eating well effortless. Real ingredients, real flavor, and a
            service you can count on every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                data-aos="fade-up"
                data-aos-delay={100 + i * 100}
                className="bg-white rounded-3xl p-8 border border-line/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-light text-brand mb-6">
                  <Icon className="text-2xl" />
                </span>
                <h3 className="font-display text-xl font-semibold text-ink mb-3">
                  {f.title}
                </h3>
                <p className="text-muted leading-relaxed text-[15px]">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
