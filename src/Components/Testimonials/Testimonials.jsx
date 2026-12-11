import { FiStar } from "react-icons/fi";

const reviews = [
  {
    quote:
      "The meals are genuinely delicious — not the bland 'healthy food' I expected. Delivery is always on time and the portions are perfect.",
    name: "Sarah Mitchell",
    role: "Busy professional",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
  {
    quote:
      "GoodFood made it easy to eat well during the week. I love knowing exactly what's in my food, and my kids actually enjoy it too.",
    name: "James Okonkwo",
    role: "Dad of two",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
  {
    quote:
      "The quality and freshness are on another level. It feels like a home-cooked meal, minus the two hours in the kitchen.",
    name: "Leila Haddad",
    role: "Fitness coach",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=face&auto=format&q=70",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p data-aos="fade-up" className="section-label mb-4">
              Loved by locals
            </p>
            <h2 data-aos="fade-up" data-aos-delay="100" className="section-title max-w-2xl">
              Real people.{" "}
              <span className="text-brand italic">Real good food.</span>
            </h2>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="lg:col-span-5 lg:flex lg:justify-end"
          >
            <div className="inline-flex items-center gap-4 bg-cream rounded-2xl px-6 py-4 border border-line/60">
              <div>
                <p className="font-display text-3xl font-bold text-ink leading-none">4.9</p>
                <p className="text-xs text-muted mt-1">Average rating</p>
              </div>
              <div className="w-px h-10 bg-line" />
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-muted mt-1.5">Based on 2,000+ reviews</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <article
              key={r.name}
              data-aos="fade-up"
              data-aos-delay={100 + i * 100}
              className="bg-cream rounded-3xl p-8 border border-line/60 flex flex-col"
            >
              <div className="flex items-center gap-1 text-accent mb-5">
                {[...Array(r.rating)].map((_, i) => (
                  <FiStar key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-ink leading-relaxed text-[15px] flex-1">
                “{r.quote}”
              </p>
              <div className="mt-7 pt-6 border-t border-line/70 flex items-center gap-4">
                <img
                  src={r.avatar}
                  alt={r.name}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-ink text-[15px]">{r.name}</p>
                  <p className="text-sm text-muted">{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
