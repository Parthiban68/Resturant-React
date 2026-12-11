import { FiCheck, FiArrowRight } from "react-icons/fi";

const plans = [
  {
    name: "Starter",
    price: "12",
    period: "per meal",
    desc: "Perfect for trying us out, no strings attached.",
    features: [
      "Choose 3–5 meals per week",
      "Free delivery over $30",
      "Pause or skip anytime",
      "Weekly rotating menu",
    ],
    featured: false,
    cta: "Get started",
  },
  {
    name: "Weekly",
    price: "10",
    period: "per meal",
    desc: "Our most-loved plan for everyday healthy eating.",
    features: [
      "Choose 6–10 meals per week",
      "Free delivery, always",
      "Pause or skip anytime",
      "Nutritionist-balanced options",
      "Priority delivery slots",
    ],
    featured: true,
    cta: "Choose Weekly",
  },
  {
    name: "Family",
    price: "9",
    period: "per meal",
    desc: "Wholesome meals that make everyone at the table happy.",
    features: [
      "Choose 12+ meals per week",
      "Free delivery, always",
      "Pause or skip anytime",
      "Family-size portions",
      "Dedicated support",
    ],
    featured: false,
    cta: "Go family",
  },
];

function Plans() {
  return (
    <section id="plans" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p data-aos="fade-up" className="section-label justify-center mb-4">
            Simple plans
          </p>
          <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
            Pick the plan that{" "}
            <span className="text-brand italic">fits your life.</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-4 text-muted text-lg leading-relaxed"
          >
            No hidden fees. No long contracts. Just good food, on your terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              data-aos="fade-up"
              data-aos-delay={100 + i * 100}
              className={`relative rounded-3xl p-8 lg:p-9 border transition-all duration-300 ${
                plan.featured
                  ? "bg-brand text-white border-brand shadow-card md:-translate-y-2"
                  : "bg-white text-ink border-line/70 hover:shadow-card hover:-translate-y-1"
              }`}
            >
              {plan.featured && (
                <span className="absolute top-6 right-6 inline-block text-[11px] font-semibold tracking-wide uppercase bg-white/15 text-white px-3 py-1.5 rounded-full">
                  Most popular
                </span>
              )}
              <p className={`text-sm font-semibold tracking-wide uppercase ${plan.featured ? "text-white/75" : "text-brand"}`}>
                {plan.name}
              </p>
              <div className="mt-5 flex items-end gap-1.5">
                <span className="font-display text-5xl font-bold leading-none">${plan.price}</span>
                <span className={`text-sm mb-1.5 ${plan.featured ? "text-white/70" : "text-muted"}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`mt-4 text-[15px] leading-relaxed ${plan.featured ? "text-white/80" : "text-muted"}`}>
                {plan.desc}
              </p>

              <div className={`mt-8 pt-7 border-t ${plan.featured ? "border-white/15" : "border-line"}`}>
                <ul className="space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <FiCheck className={`mt-0.5 flex-shrink-0 ${plan.featured ? "text-accent" : "text-brand"}`} />
                      <span className={`text-[15px] ${plan.featured ? "text-white/90" : "text-ink"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#home"
                className={`mt-8 inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full font-semibold text-[15px] transition-all duration-300 ${
                  plan.featured
                    ? "bg-white text-brand hover:bg-cream"
                    : "bg-brand-light text-brand hover:bg-brand hover:text-white"
                }`}
              >
                {plan.cta}
                <FiArrowRight className="text-sm" />
              </a>
            </div>
          ))}
        </div>

        <p data-aos="fade-up" className="mt-8 text-center text-sm text-muted">
          All plans include free nutrition guidance. Need something custom?{" "}
          <a href="#contact" className="text-brand font-medium underline underline-offset-4 decoration-brand/30 hover:decoration-brand">
            Let’s talk.
          </a>
        </p>
      </div>
    </section>
  );
}

export default Plans;
