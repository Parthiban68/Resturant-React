import { apple, kiwi, lemon, tomato } from "../../assets/Image/Image";
import { FiArrowUpRight } from "react-icons/fi";

const items = [
  {
    name: "Seasonal Fruits",
    desc: "Hand-picked, naturally sweet, and packed with vitamins.",
    image: apple,
    tag: "Fresh pick",
    tint: "bg-[#FDF1E8]",
  },
  {
    name: "Garden Vegetables",
    desc: "Crisp, organic greens sourced from local farms daily.",
    image: tomato,
    tag: "Farm to table",
    tint: "bg-[#EDF6EF]",
  },
  {
    name: "Fresh Citrus",
    desc: "Bright, zesty flavors to energize your every morning.",
    image: lemon,
    tag: "Vitamin C",
    tint: "bg-[#FBF6E3]",
  },
  {
    name: "Exotic Picks",
    desc: "Discover unique tastes from around the world.",
    image: kiwi,
    tag: "New",
    tint: "bg-[#F2F7E8]",
  },
];

function Banner() {
  return (
    <section id="menu" className="py-20 lg:py-28 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p data-aos="fade-up" className="section-label mb-4">
              Our menu
            </p>
            <h2 data-aos="fade-up" data-aos-delay="100" className="section-title">
              Taste the <span className="text-brand italic">healthy</span>{" "}
              difference.
            </h2>
            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="mt-4 text-muted text-lg leading-relaxed"
            >
              Wholesome ingredients, thoughtfully prepared. Every dish is built
              around flavor, balance, and the good stuff your body loves.
            </p>
          </div>
          <a
            data-aos="fade-up"
            data-aos-delay="200"
            href="#about"
            className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all duration-300 self-start md:self-auto"
          >
            Learn our story <FiArrowUpRight className="text-lg" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <article
              key={item.name}
              data-aos="fade-up"
              data-aos-delay={100 + i * 100}
              className="group bg-cream rounded-3xl p-6 border border-line/60 hover:shadow-card hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="inline-block text-xs font-semibold tracking-wide uppercase text-brand bg-brand-light px-3 py-1.5 rounded-full">
                  {item.tag}
                </span>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-line text-muted group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-all duration-300">
                  <FiArrowUpRight />
                </span>
              </div>
              <div
                className={`${item.tint} rounded-2xl h-44 flex items-center justify-center mb-6 overflow-hidden`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-32 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-2">
                {item.name}
              </h3>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Banner;
