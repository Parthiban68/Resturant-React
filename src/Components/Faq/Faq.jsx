import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    q: "What areas do you deliver to?",
    a: "We currently deliver across Miami and nearby neighborhoods. Enter your address at the top of the page to check availability — we’re expanding quickly.",
  },
  {
    q: "How fresh are the meals?",
    a: "Every meal is cooked the same day it’s delivered using seasonal ingredients from local suppliers. No preservatives, no frozen shortcuts.",
  },
  {
    q: "Do I need a subscription?",
    a: "No. You can order once or choose a weekly plan. Plans are flexible — you can pause, skip a week, or cancel anytime from your account.",
  },
  {
    q: "Can I customize meals for dietary needs?",
    a: "Yes. Our menu includes vegetarian, high-protein, and lighter options, and each dish lists calories and key ingredients so you can pick what fits you.",
  },
  {
    q: "What if I’m not home for delivery?",
    a: "No problem. Our packaging is insulated and eco-friendly to keep your food fresh. You can also add delivery notes at checkout.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-cream">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p data-aos="fade-up" className="section-label mb-4">
              Questions
            </p>
            <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
              The small things,{" "}
              <span className="text-brand italic">answered.</span>
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-5 text-muted leading-relaxed"
            >
              Everything you need to know before your first order. Still
              curious? We’re happy to help.
            </p>
            <a
              data-aos="fade-up"
              data-aos-delay="200"
              href="#contact"
              className="inline-flex mt-8 text-brand font-semibold underline underline-offset-4 decoration-brand/30 hover:decoration-brand transition-colors"
            >
              Contact us
            </a>
          </div>

          <div className="lg:col-span-8" data-aos="fade-up" data-aos-delay="100">
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={faq.q} className="py-1">
                    <button
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      className="w-full flex items-start justify-between gap-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-lg sm:text-xl font-semibold text-ink leading-snug">
                        {faq.q}
                      </span>
                      <span className="mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full border border-line text-brand flex-shrink-0">
                        {isOpen ? <FiMinus /> : <FiPlus />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-6 pr-12 text-muted leading-relaxed max-w-2xl">
                        {faq.a}
                      </p>
                    )}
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
