/* eslint-disable react/prop-types */
import { FiUser } from "react-icons/fi";

function AccountButton({ className = "", full = false }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-brand text-brand font-semibold px-5 py-2.5 hover:bg-brand hover:text-white transition-colors duration-300 ${full ? "w-full" : ""} ${className}`}
    >
      <FiUser className="text-base" />
      <span>Sign in</span>
    </button>
  );
}

export default AccountButton;
