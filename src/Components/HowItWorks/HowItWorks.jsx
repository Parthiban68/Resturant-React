import { FiMapPin, FiSliders, FiSmile } from "react-icons/fi";

const steps = [
  {
    icon: FiSliders,
    step: "01",
    title: "Choose your meals",
    desc: "Pick from a weekly menu of chef-crafted dishes that fit your taste and goals.",
  },
  {
    icon: FiMapPin,
    step: "02",
    title: "We cook & deliver",
    desc: "Your meals are prepared fresh and delivered to your door, right on schedule.",
  },
  {
    icon: FiSmile,
    step: "03",
    title: "Heat, eat, enjoy",
    desc: "Ready in minutes. Real food, real flavor — no prep, no cleanup, no stress.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-4">
            <p data-aos="fade-up" className="section-label mb-4">
              How it works
            </p>
            <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
              Healthy eating,{" "}
              <span className="text-brand italic">made easy.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-5 text-muted text-lg leading-relaxed max-w-md"
            >
              Three simple steps between you and a better meal. We handle the
              planning, shopping, and cooking.
            </p>
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-8 rounded-3xl overflow-hidden border border-line/60"
            >
              <img
                src="https://images.unsplash.com/photo-1556911220-bffba0dcb6e7?w=900&h=700&fit=crop&auto=format&q=75"
                alt="Fresh ingredients prepared in a bright kitchen"
                loading="lazy"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  data-aos="fade-up"
                  data-aos-delay={100 + i * 100}
                  className="relative bg-white rounded-3xl p-8 border border-line/60"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-light text-brand">
                      <Icon className="text-2xl" />
                    </span>
                    <span className="font-display text-4xl font-bold text-brand/10">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-3">
                    {s.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-[15px]">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
