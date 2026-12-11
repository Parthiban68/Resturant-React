import { FiCheckCircle } from "react-icons/fi";

const points = [
  "Nutritionist-planned, chef-crafted menus",
  "Locally sourced, seasonal ingredients",
  "No preservatives or artificial additives",
  "Eco-friendly packaging, always",
];

function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          <div className="relative" data-aos="fade-right">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1540914124281-342587941389?w=700&h=900&fit=crop&auto=format&q=75"
                  alt="Fresh healthy salad being prepared"
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover rounded-3xl"
                />
                <div className="bg-brand-light rounded-3xl p-6">
                  <p className="font-display text-3xl font-bold text-brand">8+</p>
                  <p className="text-sm text-muted mt-1">Years of cooking fresh</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-[#FBF3E3] rounded-3xl p-6">
                  <p className="font-display text-3xl font-bold text-ink">98%</p>
                  <p className="text-sm text-muted mt-1">Customers come back</p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=700&h=900&fit=crop&auto=format&q=75"
                  alt="A spread of fresh vegetables and ingredients"
                  loading="lazy"
                  className="w-full h-72 sm:h-80 object-cover rounded-3xl"
                />
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="100">
            <p className="section-label mb-4">Our story</p>
            <h2 className="section-title">
              Real ingredients.{" "}
              <span className="text-brand italic">Real care.</span>
            </h2>
            <p className="mt-6 text-muted text-lg leading-relaxed">
              GoodFood started with a simple belief: everyone deserves food that
              is both nourishing and genuinely delicious. No shortcuts, no
              mystery ingredients — just honest cooking.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              We partner with local growers and skilled chefs to bring you meals
              that feel good to eat and even better to come back to.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <FiCheckCircle className="text-brand text-lg mt-0.5 flex-shrink-0" />
                  <span className="text-ink text-[15px]">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-5">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=160&h=160&fit=crop&crop=face&auto=format&q=70"
                alt="Head chef"
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-ink">Daniel Reeves</p>
                <p className="text-sm text-muted">Head Chef & Co-founder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
