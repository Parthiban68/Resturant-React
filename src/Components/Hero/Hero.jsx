import { useState } from "react";
import { hero } from "../../assets/Image/Image";
import {
  FiStar,
  FiMapPin,
  FiArrowRight,
  FiClock,
  FiCheck,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa6";

const stats = [
  { value: "12k+", label: "Happy tables" },
  { value: "4.9/5", label: "Average rating" },
  { value: "30 min", label: "Door to door" },
];

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop&crop=face&auto=format&q=70",
];

function Hero() {
  const [postcode, setPostcode] = useState("");
  const [checked, setChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (postcode.trim().length > 0) setChecked(true);
  };

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-ember/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand/10 blur-3xl" />

      <div className="container grid grid-cols-1 items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-16">
        <div className="max-w-xl lg:col-span-6">
          <p data-aos="fade-up" className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
            <FaLeaf className="text-ember" />
            Chef-crafted · Delivered fresh
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-6 font-display text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.5rem]"
          >
            Real food,
            <br />
            <span className="italic text-ember">made joyful.</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
          >
            Seasonally sourced, nutritionist-approved meals cooked by real chefs
            and delivered to your door in 30 minutes. No prep. No guesswork.
          </p>

          <form
            onSubmit={handleSubmit}
            data-aos="fade-up"
            data-aos-delay="220"
            className="mt-8 flex max-w-lg flex-col gap-2 rounded-[1.4rem] border border-line/80 bg-paper p-2 shadow-soft sm:flex-row sm:items-center"
          >
            <label className="flex flex-1 items-center gap-3 px-4 py-3">
              <FiMapPin className="flex-shrink-0 text-lg text-ember" />
              <span className="sr-only">Delivery postcode</span>
              <input
                type="text"
                value={postcode}
                onChange={(e) => {
                  setPostcode(e.target.value);
                  setChecked(false);
                }}
                placeholder="Enter your postcode"
                className="w-full min-w-0 bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
            </label>
            <button type="submit" className="btn-primary flex-shrink-0 py-3">
              {checked ? "We deliver here" : "Check delivery"}
              {checked ? <FiCheck /> : <FiArrowRight className="text-sm" />}
            </button>
          </form>

          {checked && (
            <p className="mt-2 pl-2 text-sm font-medium text-brand animate-pop-in">
              Great news — we deliver to {postcode.trim()}. First delivery is free.
            </p>
          )}

          <div
            data-aos="fade-up"
            data-aos-delay="280"
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
          >
            <span className="inline-flex items-center gap-2">
              <FiClock className="text-brand" />
              Delivery in 30 minutes
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" />
              No subscription required
            </span>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="340"
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-cream object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-0.5 text-sm text-muted">
                  Loved by <span className="font-semibold text-ink">2,000+</span> locals
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-7 border-l border-line pl-7 sm:flex">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-xl font-semibold leading-none text-ink">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-6" data-aos="fade-left" data-aos-delay="120">
          <div className="relative mx-auto max-w-[540px]">
            <div className="absolute inset-x-6 bottom-2 top-10 rounded-full bg-white" />
            {/* <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/20 animate-spin-slow" /> */}
            <span className="absolute -left-3 top-16 h-4 w-4 rounded-full bg-gold shadow-soft" />
            <span className="absolute bottom-16 right-2 h-3 w-3 rounded-full bg-ember" />

            <img
              src={hero}
              alt="A vibrant bowl of fresh, healthy food with seasonal vegetables"
              className="relative z-10 mx-auto w-full drop-shadow-2xl"
            />

            <div className="absolute left-0 top-6 z-20 flex items-center gap-3 rounded-2xl border border-line/60 bg-paper/95 px-3.5 py-3 shadow-card backdrop-blur-sm animate-float sm:-left-2">
              <img
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=120&h=120&fit=crop&auto=format&q=70"
                alt="Today's special bowl"
                className="h-11 w-11 rounded-xl object-cover"
                loading="lazy"
              />
              <div>
                <p className="text-[13px] font-semibold text-ink">Today&apos;s special</p>
                <p className="text-[11px] text-muted">Rainbow nourish bowl</p>
              </div>
            </div>

            <div className="absolute bottom-10 right-0 z-20 rounded-2xl border border-line/60 bg-paper/95 px-4 py-3 shadow-card backdrop-blur-sm sm:-right-2">
              <div className="flex items-center gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="h-3 w-3 fill-current" />
                ))}
              </div>
              <p className="mt-1 font-display text-xl font-semibold leading-none text-ink">
                4.9<span className="text-sm text-muted">/5</span>
              </p>
              <p className="mt-1 text-[11px] text-muted">2,000+ reviews</p>
            </div>

            <div className="absolute -right-1 top-2 z-20 grid h-20 w-20 place-items-center rounded-full bg-ember text-center text-white shadow-card sm:right-4">
              <div>
                <p className="font-display text-lg font-semibold leading-none">100%</p>
                <p className="text-[9px] font-bold uppercase tracking-widest text-white/85">
                  Fresh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-8 sm:hidden">
        <div className="grid grid-cols-3 gap-4 border-t border-line pt-6">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-xl font-semibold text-ink">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
