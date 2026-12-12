import { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import { FaInstagram, FaFacebookF, FaXTwitter, FaLeaf } from "react-icons/fa6";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "Our menu", href: "#menu" },
      { label: "How it works", href: "#how" },
      { label: "Plans", href: "#plans" },
      { label: "Our story", href: "#about" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "#faq" },
      { label: "Contact us", href: "#contact" },
      { label: "Delivery info", href: "#how" },
      { label: "Privacy policy", href: "#" },
    ],
  },
];

const socials = [
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaXTwitter, label: "X" },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim().length > 0) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-brand-deep text-cream">
      <div className="pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-brand/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-80 w-80 rounded-full bg-ember/10 blur-3xl" />

      <div className="container relative">
        <div className="grid grid-cols-1 items-center gap-10 border-b border-cream/10 py-16 lg:grid-cols-2 lg:py-20">
          <div data-aos="fade-right">
            <p className="inline-flex items-center gap-2 rounded-full border border-cream/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
              <FaLeaf /> Join the table
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-cream sm:text-5xl">
              Your best meal is
              <br />
              <span className="italic text-gold">one tap away.</span>
            </h2>
            <p className="mt-4 max-w-md text-cream/60">
              Get the weekly menu, seasonal specials, and members-only drops
              straight to your inbox.
            </p>
          </div>

          <div data-aos="fade-left" data-aos-delay="100" className="lg:pl-8">
            <form onSubmit={handleSubscribe} className="flex max-w-md flex-col gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-2 rounded-full border border-cream/15 bg-cream/5 p-1.5 sm:flex-row">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  className="w-full min-w-0 rounded-full bg-transparent px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                />
                <button type="submit" className="btn-ember flex-shrink-0 py-3">
                  {subscribed ? "Subscribed" : "Subscribe"}
                  {subscribed ? <FiCheck /> : <FiArrowRight className="text-sm" />}
                </button>
              </div>
              {subscribed ? (
                <p className="pl-2 text-sm font-medium text-gold animate-pop-in">
                  You&apos;re on the list. Fresh menus are on the way.
                </p>
              ) : (
                <p className="pl-2 text-xs text-cream/40">
                  No spam — just good food. Unsubscribe anytime.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cream/10 text-gold">
                <FaLeaf className="text-lg" />
              </span>
              <span className="font-display text-[1.7rem] font-semibold leading-none tracking-tight text-cream">
                goodfood<span className="text-ember">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm leading-relaxed text-cream/60">
              Fresh, healthy meals crafted with care and delivered to your door.
              Good food, made for real life.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:border-ember hover:bg-ember hover:text-white"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h4 className="font-semibold text-cream">{group.title}</h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[15px] text-cream/60 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-4">
            <h4 className="font-semibold text-cream">Get in touch</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3 text-cream/60">
                <FiMapPin className="mt-1 flex-shrink-0 text-gold" />
                <span className="text-[15px]">
                  120 Market Street, Suite 40
                  <br />
                  Miami, FL 33101
                </span>
              </li>
              <li>
                <a
                  href="mailto:hello@goodfood.com"
                  className="flex items-center gap-3 text-cream/60 transition-colors hover:text-cream"
                >
                  <FiMail className="flex-shrink-0 text-gold" />
                  <span className="text-[15px]">hello@goodfood.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-cream/60 transition-colors hover:text-cream"
                >
                  <FiPhone className="flex-shrink-0 text-gold" />
                  <span className="text-[15px]">+1 (555) 123-4567</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pointer-events-none select-none overflow-hidden">
          <p className="-mb-6 text-center font-display text-[22vw] font-semibold leading-none tracking-tighter text-cream/[0.04]">
            goodfood
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/10 py-7 text-sm text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} GoodFood. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-cream/80">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-cream/80">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
