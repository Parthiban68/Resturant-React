import { useState } from "react";
import { FiStar, FiArrowLeft, FiArrowRight } from "react-icons/fi";

const reviews = [
  {
    quote:
      "The meals are genuinely delicious — not the bland 'healthy food' I expected. Delivery is always on time and the portions are perfect.",
    name: "Sarah Mitchell",
    role: "Busy professional",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
  {
    quote:
      "GoodFood made it easy to eat well during the week. I love knowing exactly what's in my food, and my kids actually enjoy it too.",
    name: "James Okonkwo",
    role: "Dad of two",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
  {
    quote:
      "The quality and freshness are on another level. It feels like a home-cooked meal, minus the two hours in the kitchen.",
    name: "Leila Haddad",
    role: "Fitness coach",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=160&h=160&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  const go = (dir) =>
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="bg-paper py-20 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-aos="fade-right">
            <p className="section-label mb-4">Loved by locals</p>
            <h2 className="section-title">
              Real people.{" "}
              <span className="italic text-brand">Real good food.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Over 2,000 neighbours have made GoodFood part of their week. Here&apos;s
              what they have to say.
            </p>

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-line/70 bg-brand-50 px-6 py-4">
              <p className="font-display text-4xl font-semibold leading-none text-ink">
                4.9
              </p>
              <div className="h-10 w-px bg-line" />
              <div>
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-muted">Based on 2,000+ reviews</p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-cream"
              >
                <FiArrowLeft />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-brand hover:bg-brand hover:text-cream"
              >
                <FiArrowRight />
              </button>
              <div className="ml-2 flex items-center gap-1.5">
                {reviews.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-6 bg-ember" : "w-1.5 bg-line"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" data-aos="fade-left" data-aos-delay="100">
            <figure
              key={index}
              className="relative overflow-hidden rounded-[2rem] border border-line/70 bg-white p-8 shadow-soft animate-pop-in sm:p-10"
            >
              <span className="pointer-events-none absolute -right-2 -top-8 font-display text-[9rem] leading-none text-brand/10">
                &rdquo;
              </span>
              <div className="flex items-center gap-1 text-gold">
                {[...Array(review.rating)].map((_, i) => (
                  <FiStar key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="relative mt-6 font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-line pt-6">
                <img
                  src={review.avatar}
                  alt={review.name}
                  loading="lazy"
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-ink">{review.name}</p>
                  <p className="text-sm text-muted">{review.role}</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
