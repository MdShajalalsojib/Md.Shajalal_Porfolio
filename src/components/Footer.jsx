import {
  FaArrowUp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Experience", to: "/experience" },
  { label: "Coding", to: "/coding" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-700/60 bg-[#080e1d] text-slate-300">
      <div className="mx-auto grid max-w-[1340px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_.8fr_1fr] md:gap-12">
        <div>
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-white no-underline"
          >
            Md. Shajalal<span className="text-indigo-400">.</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            CSE student and developer in Dhaka, Bangladesh, building useful and
            thoughtful web experiences.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold uppercase tracking-[.16em] text-slate-100">
            Explore
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm">
            {footerLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="text-slate-400 no-underline transition hover:text-blue-400"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[.16em] text-slate-100">
            Get in touch
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                className="inline-flex items-center gap-3 text-slate-400 no-underline transition hover:text-blue-400"
                href="mailto:mdshahjalalsojib@gmail.com"
              >
                <FaEnvelope className="text-blue-400" aria-hidden="true" />
                mdshahjalalsojib@gmail.com
              </a>
            </li>
            <li>
              <a
                className="inline-flex items-center gap-3 text-slate-400 no-underline transition hover:text-blue-400"
                href="tel:+8801732077391"
              >
                <FaPhoneAlt className="text-blue-400" aria-hidden="true" />
                +880 1732077391
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-slate-400">
              <FaMapMarkerAlt className="text-blue-400" aria-hidden="true" />
              Dhaka, Bangladesh
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6">
          <p>© {new Date().getFullYear()} Md. Shajalal. All rights reserved.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-slate-400 no-underline transition hover:text-blue-400"
          >
            Back to top <FaArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
