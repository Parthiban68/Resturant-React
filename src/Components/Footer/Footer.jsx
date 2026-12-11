import { FiPhone, FiMail, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Our menu", href: "#menu" },
      { label: "Why choose us", href: "#why" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "#" },
      { label: "Delivery info", href: "#" },
      { label: "Terms & conditions", href: "#" },
      { label: "Privacy policy", href: "#" },
    ],
  },
];

function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="container pt-16 lg:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand text-white font-display text-lg leading-none">
                g
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">
                Good<span className="text-brand">Food</span>
              </span>
            </a>
            <p className="mt-5 text-white/65 leading-relaxed max-w-sm">
              Fresh, healthy meals crafted with care and delivered to your door.
              Eat well, feel good, every single day.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: FaInstagram, label: "Instagram" },
                { icon: FaFacebookF, label: "Facebook" },
                { icon: FaXTwitter, label: "X" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 text-white/70 hover:bg-brand hover:border-brand hover:text-white transition-all duration-300"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h4 className="font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/65 hover:text-white transition-colors duration-200 text-[15px]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h4 className="font-semibold text-white mb-4">Get in touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/65">
                <FiMapPin className="text-brand mt-1 flex-shrink-0" />
                <span className="text-[15px]">
                  120 Market Street, Suite 40
                  <br />
                  Miami, FL 33101
                </span>
              </li>
              <li>
                <a
                  href="mailto:hello@goodfood.com"
                  className="flex items-center gap-3 text-white/65 hover:text-white transition-colors"
                >
                  <FiMail className="text-brand flex-shrink-0" />
                  <span className="text-[15px]">hello@goodfood.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-white/65 hover:text-white transition-colors"
                >
                  <FiPhone className="text-brand flex-shrink-0" />
                  <span className="text-[15px]">+1 (555) 123-4567</span>
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-sm text-white/50 mb-3">Subscribe for fresh updates</p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full min-w-0 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-brand/70"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-brand hover:bg-brand-dark text-white flex-shrink-0 transition-colors duration-300"
                >
                  <FiArrowUpRight className="text-lg" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm text-white/45">
          <p>© {new Date().getFullYear()} GoodFood. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/80 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
