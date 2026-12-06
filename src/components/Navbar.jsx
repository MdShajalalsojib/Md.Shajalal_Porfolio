import { useState } from 'react';
import {
  FaArrowRight,
  FaBars,
  FaCheckCircle,
  FaTimes,
  FaWhatsapp,
} from 'react-icons/fa';
import { Link } from 'react-router';
import NavbarLinks from './NavbarLinks.jsx';
import SocialLinks from './SocialLinks.jsx';

function Navbar({ isLight, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-30 px-3 pt-3 max-[560px]:px-2 max-[560px]:pt-2 ${
        isLight ? 'bg-slate-100' : 'bg-[#050b23]'
      }`}
    >
      <nav
        className={`relative mx-auto flex min-h-[84px] w-full max-w-[1500px] items-center rounded-[19px] border px-5 shadow-[0_0_10px_rgba(70,102,255,0.6),0_0_28px_rgba(101,39,255,0.35),inset_0_0_14px_rgba(44,131,255,0.12)] max-[950px]:min-h-[76px] max-[800px]:px-4 max-[560px]:min-h-[68px] max-[560px]:rounded-[15px] max-[560px]:px-3 ${
          isLight
            ? 'border-indigo-300 bg-gradient-to-r from-white via-slate-100 to-indigo-50'
            : 'border-indigo-300/70 bg-[linear-gradient(110deg,#071431_0%,#12103d_52%,#06132e_100%)]'
        }`}
        aria-label="Main navigation"
      >
        <Link
          className={`flex shrink-0 items-center gap-3 no-underline max-[560px]:gap-2 ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}
          to="/"
          onClick={closeMenu}
          aria-label="Md. Shajalal home"
        >
          <span className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-full border-2 border-cyan-300 bg-[#10112f] shadow-[0_0_12px_rgba(0,217,255,0.8),inset_0_0_12px_rgba(0,217,255,0.25)] max-[560px]:h-11 max-[560px]:w-11">
            <img
              className="h-full w-full object-cover"
              src="https://i.ibb.co.com/MDtWtVhC/Untitled-design.png"
              alt="Md. Shajalal"
            />
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[16px] font-bold tracking-tight max-[560px]:text-sm">
              Md. Shajalal
              <FaCheckCircle
                className="shrink-0 text-[14px] text-sky-400"
                aria-label="Verified"
              />
            </span>
            <span
              className={`whitespace-nowrap text-[11px] max-[560px]:text-[10px] ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              CSE Student, GUB
            </span>
          </span>
        </Link>

        <span
          className="mx-6 h-[42px] w-px shrink-0 bg-gradient-to-b from-transparent via-slate-400/70 to-transparent max-[1200px]:mx-4 max-[950px]:hidden"
          aria-hidden="true"
        />

        <NavbarLinks
          menuOpen={menuOpen}
          onNavigate={closeMenu}
          isLight={isLight}
          onToggleTheme={onToggleTheme}
        />

        <a
          className="ml-auto inline-flex min-h-[58px] shrink-0 items-center gap-2.5 rounded-[17px] border border-emerald-400/80 bg-gradient-to-r from-emerald-500/20 to-cyan-400/10 px-3 shadow-[0_0_12px_rgba(0,255,157,0.55),inset_0_0_12px_rgba(0,255,157,0.1)] transition hover:shadow-[0_0_18px_rgba(0,255,157,0.8)] max-[950px]:ml-auto max-[800px]:min-h-12 max-[560px]:h-10 max-[560px]:min-h-10 max-[560px]:w-10 max-[560px]:justify-center max-[560px]:gap-0 max-[560px]:rounded-full max-[560px]:px-0"
          href="https://wa.me/8801732077391"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp
            aria-hidden="true"
            className="shrink-0 text-[34px] text-[#27ed9a] max-[800px]:text-[27px] max-[560px]:text-[24px]"
          />
          <span className="whitespace-nowrap text-[12px] font-semibold text-white max-[560px]:hidden">
            WhatsApp
          </span>
          <FaArrowRight
            aria-hidden="true"
            className="ml-1 text-[11px] text-white max-[800px]:hidden"
          />
        </a>

        <SocialLinks
          isLight={isLight}
          onToggleTheme={onToggleTheme}
          className="mx-3 flex max-[1200px]:hidden"
        />

        <button
          className={`ml-4 hidden h-20 w-20 shrink-0 place-items-center rounded-full border text-2xl shadow-[0_0_12px_rgba(96,48,255,0.45)] transition max-[950px]:ml-3 max-[950px]:grid max-[950px]:h-16 max-[950px]:w-16 max-[560px]:ml-2 max-[560px]:h-9 max-[560px]:w-9 max-[560px]:text-base ${
            isLight
              ? 'border-indigo-300 bg-white text-slate-800 hover:border-cyan-500 hover:text-indigo-700'
              : 'border-indigo-500 bg-indigo-950/60 text-white hover:border-cyan-300 hover:text-cyan-200'
          }`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="side-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
