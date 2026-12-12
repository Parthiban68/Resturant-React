import { useState } from "react";
import { FiPlus, FiArrowRight } from "react-icons/fi";

const faqs = [
  {
    q: "What areas do you deliver to?",
    a: "We currently deliver across Miami and nearby neighborhoods. Enter your postcode at the top of the page to check availability — we're expanding quickly.",
  },
  {
    q: "How fresh are the meals?",
    a: "Every meal is cooked the same day it's delivered using seasonal ingredients from local suppliers. No preservatives, no frozen shortcuts.",
  },
  {
    q: "Do I need a subscription?",
    a: "No. You can order once or choose a weekly plan. Plans are flexible — you can pause, skip a week, or cancel anytime from your account.",
  },
  {
    q: "Can I customize meals for dietary needs?",
    a: "Yes. Our menu includes vegetarian, high-protein, and lighter options, and each dish lists calories and key macros so you can pick what fits you.",
  },
  {
    q: "What if I'm not home for delivery?",
    a: "No problem. Our packaging is insulated and eco-friendly to keep your food fresh. You can also add delivery notes at checkout.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p data-aos="fade-up" className="section-label mb-4">
              Questions
            </p>
            <h2 data-aos="fade-up" data-aos-delay="80" className="section-title">
              The small things,{" "}
              <span className="italic text-brand">answered.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="140"
              className="mt-5 leading-relaxed text-muted"
            >
              Everything you need to know before your first order. Still curious?
              We&apos;re happy to help.
            </p>
            <a
              data-aos="fade-up"
              data-aos-delay="200"
              href="#contact"
              className="btn-outline mt-8 py-3"
            >
              Contact us
              <FiArrowRight className="text-sm" />
            </a>
          </div>

          <div className="lg:col-span-8" data-aos="fade-up" data-aos-delay="100">
            <div className="space-y-3">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={faq.q}
                    className={`overflow-hidden rounded-[1.4rem] border transition-colors ${
                      isOpen
                        ? "border-brand/30 bg-paper shadow-soft"
                        : "border-line/70 bg-paper/60"
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                        {faq.q}
                      </span>
                      <span
                        className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-ember bg-ember text-white"
                            : "border-line text-brand"
                        }`}
                      >
                        <FiPlus />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 pr-16 leading-relaxed text-muted">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Faq;
