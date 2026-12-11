import { useState, useEffect } from "react";
import { navLinks } from "../../utils/link";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { FiArrowRight } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-cream/95 backdrop-blur-md shadow-sm" : "bg-cream/80 backdrop-blur-sm"
      }`}
    >
      <div className="container flex items-center justify-between py-4 lg:py-5">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand text-white font-display text-lg leading-none">
            g
          </span>
          <span className="font-display text-2xl font-bold text-ink tracking-tight">
            Good<span className="text-brand">Food</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-[15px] font-medium text-muted hover:text-brand transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a href="#plans" className="text-[15px] font-semibold text-ink hover:text-brand transition-colors">
            Sign in
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-dark transition-colors duration-300"
          >
            Order now
            <FiArrowRight className="text-sm" />
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-brand/5 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <HiX className="text-2xl" /> : <HiOutlineMenuAlt3 className="text-2xl" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-cream/98 backdrop-blur-md">
          <nav className="container py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ink hover:text-brand transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#menu"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 bg-brand text-white px-5 py-3 rounded-full font-semibold"
            >
              Order now <FiArrowRight />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
