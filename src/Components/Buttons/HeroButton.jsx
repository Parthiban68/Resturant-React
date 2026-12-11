/* eslint-disable react/prop-types */
import { FaArrowRight } from "react-icons/fa";

function HeroButton({ children = "Explore Menu", onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-3 bg-brand text-white pl-7 pr-2 py-2 rounded-full font-semibold text-[15px] shadow-sm hover:bg-brand-dark transition-colors duration-300 ${className}`}
    >
      <span>{children}</span>
      <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/15 group-hover:bg-white/25 group-hover:translate-x-0.5 transition-all duration-300">
        <FaArrowRight className="text-sm" />
      </span>
    </button>
  );
}

export default HeroButton;
