import { useState } from "react";
import { FiCheck, FiArrowRight } from "react-icons/fi";

const plans = [
  {
    name: "Starter",
    weekly: "12",
    monthly: "10",
    period: "per meal",
    desc: "Perfect for trying us out, no strings attached.",
    features: [
      "Choose 3–5 meals per week",
      "Free delivery over $40",
      "Pause or skip anytime",
      "Weekly rotating menu",
    ],
    featured: false,
    cta: "Get started",
  },
  {
    name: "Weekly",
    weekly: "10",
    monthly: "8",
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
    weekly: "9",
    monthly: "7",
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
  const [billing, setBilling] = useState("weekly");

  return (
    <section id="plans" className="relative py-20 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p data-aos="fade-up" className="section-label justify-center mb-4">
            Simple plans
          </p>
          <h2 data-aos="fade-up" data-aos-delay="80" className="section-title">
            Pick the plan that{" "}
            <span className="italic text-brand">fits your life.</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-4 text-lg leading-relaxed text-muted"
          >
            No hidden fees. No long contracts. Just good food, on your terms.
          </p>
        </div>

        <div
          data-aos="fade-up"
          className="mx-auto mb-12 flex w-fit items-center gap-1 rounded-full border border-line bg-paper p-1"
        >
          <button
            onClick={() => setBilling("weekly")}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              billing === "weekly"
                ? "bg-brand text-cream shadow-soft"
                : "text-muted hover:text-ink"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setBilling("monthly")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              billing === "monthly"
                ? "bg-brand text-cream shadow-soft"
                : "text-muted hover:text-ink"
            }`}
          >
            Monthly
            <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-deep">
              Save 20%
            </span>
          </button>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {plans.map((plan, i) => {
            const price = billing === "weekly" ? plan.weekly : plan.monthly;
            return (
              <div
                key={plan.name}
                data-aos="fade-up"
                data-aos-delay={80 + i * 80}
                className={`relative flex flex-col rounded-[2rem] border p-8 transition-all duration-300 lg:p-9 ${
                  plan.featured
                    ? "border-brand-deep bg-brand-deep text-cream shadow-lift md:-translate-y-3"
                    : "border-line/70 bg-paper text-ink hover:-translate-y-1 hover:shadow-card"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-deep">
                    Most popular
                  </span>
                )}

                <p
                  className={`text-xs font-bold uppercase tracking-[0.14em] ${
                    plan.featured ? "text-gold" : "text-ember"
                  }`}
                >
                  {plan.name}
                </p>
                <div className="mt-5 flex items-end gap-1.5">
                  <span className="font-display text-5xl font-semibold leading-none">
                    ${price}
                  </span>
                  <span
                    className={`mb-1.5 text-sm ${
                      plan.featured ? "text-cream/60" : "text-muted"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`mt-4 text-[15px] leading-relaxed ${
                    plan.featured ? "text-cream/70" : "text-muted"
                  }`}
                >
                  {plan.desc}
                </p>

                <div
                  className={`mt-8 flex-1 border-t pt-7 ${
                    plan.featured ? "border-cream/15" : "border-line"
                  }`}
                >
                  <ul className="space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <FiCheck
                          className={`mt-0.5 flex-shrink-0 ${
                            plan.featured ? "text-gold" : "text-ember"
                          }`}
                        />
                        <span
                          className={`text-[15px] ${
                            plan.featured ? "text-cream/90" : "text-ink"
                          }`}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#menu"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 ${
                    plan.featured
                      ? "bg-gold text-brand-deep hover:bg-cream"
                      : "bg-brand-light text-brand hover:bg-brand hover:text-cream"
                  }`}
                >
                  {plan.cta}
                  <FiArrowRight className="text-sm" />
                </a>
              </div>
            );
          })}
        </div>

        <p data-aos="fade-up" className="mt-8 text-center text-sm text-muted">
          All plans include free nutrition guidance + rewards points. Need
          something custom?{" "}
          <a
            href="#contact"
            className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
          >
            Let&apos;s talk.
          </a>
        </p>
      </div>
    </section>
  );
}

export default Plans;
