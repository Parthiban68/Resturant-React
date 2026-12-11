import { FiMapPin, FiSliders, FiSmile } from "react-icons/fi";

const steps = [
  {
    icon: FiSliders,
    step: "01",
    title: "Choose your meals",
    desc: "Browse the weekly menu and pick dishes that match your taste and goals.",
  },
  {
    icon: FiMapPin,
    step: "02",
    title: "We cook & deliver",
    desc: "Everything is prepared fresh and brought to your door, right on schedule.",
  },
  {
    icon: FiSmile,
    step: "03",
    title: "Heat, eat, enjoy",
    desc: "Ready in minutes. Real flavor, no prep, no cleanup, no stress.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="py-20 lg:py-28 bg-cream overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative" data-aos="fade-right">
            <div className="absolute -top-5 -left-5 w-36 h-36 bg-brand/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 right-10 w-28 h-28 bg-accent/25 rounded-full blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden border border-line/60 shadow-soft bg-[#E6ECE3]">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1000&h=1200&fit=crop&auto=format&q=75"
                alt="Fresh ingredients prepared in a bright kitchen"
                loading="lazy"
                className="w-full h-[420px] sm:h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto">
                <div className="inline-flex items-center gap-4 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-card">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=100&h=100&fit=crop&auto=format&q=70"
                      alt=""
                      className="w-9 h-9 rounded-full object-cover border-2 border-white"
                      loading="lazy"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=100&h=100&fit=crop&auto=format&q=70"
                      alt=""
                      className="w-9 h-9 rounded-full object-cover border-2 border-white"
                      loading="lazy"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&h=100&fit=crop&auto=format&q=70"
                      alt=""
                      className="w-9 h-9 rounded-full object-cover border-2 border-white"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Made fresh daily</p>
                    <p className="text-xs text-muted">From our kitchen to you</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="100">
            <p className="section-label mb-4">How it works</p>
            <h2 className="section-title max-w-lg">
              Healthy eating,{" "}
              <span className="text-brand italic">made easy.</span>
            </h2>
            <p className="mt-5 text-muted text-lg leading-relaxed max-w-lg">
              Three simple steps between you and a better meal. We handle the
              planning, shopping, and cooking.
            </p>

            <div className="mt-10 space-y-7">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.step}
                    data-aos="fade-up"
                    data-aos-delay={150 + i * 100}
                    className="flex gap-5"
                  >
                    <div className="flex flex-col items-center">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-line/70 text-brand shadow-sm flex-shrink-0">
                        <Icon className="text-xl" />
                      </span>
                      {i < steps.length - 1 && (
                        <span className="w-px flex-1 bg-line mt-3" />
                      )}
                    </div>
                    <div className="pb-7 last:pb-0">
                      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-brand/70 mb-1.5">
                        Step {s.step}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-ink mb-2">
                        {s.title}
                      </h3>
                      <p className="text-muted leading-relaxed text-[15px] max-w-md">
                        {s.desc}
                      </p>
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

export default HowItWorks;
