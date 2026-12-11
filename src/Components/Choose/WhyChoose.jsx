import { FiTruck, FiHeart, FiSun, FiClock } from "react-icons/fi";

const features = [
  {
    icon: FiSun,
    title: "Fresh & Natural",
    desc: "We source seasonal produce from trusted local farms every single morning.",
  },
  {
    icon: FiHeart,
    title: "Made with Care",
    desc: "Every meal is crafted by chefs who believe healthy food should taste amazing.",
  },
  {
    icon: FiTruck,
    title: "Fast Delivery",
    desc: "From our kitchen to your door in under 30 minutes, fresh and ready to enjoy.",
  },
  {
    icon: FiClock,
    title: "Easy to Order",
    desc: "A simple menu, flexible plans, and delivery that fits your schedule.",
  },
];

function WhyChoose() {
  return (
    <section id="why" className="py-20 lg:py-28 bg-brand-50">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p data-aos="fade-up" className="section-label justify-center mb-4">
            Why choose us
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
