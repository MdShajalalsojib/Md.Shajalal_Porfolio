import {
  FaGithub,
  FaLinkedinIn,
  FaMoon,
  FaSun,
  FaYoutube,
} from 'react-icons/fa';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: FaYoutube },
];

function SocialLinks({ isLight, onToggleTheme, className = '' }) {
  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-full border border-violet-500/80 bg-gradient-to-r from-[#080d2c] via-[#111039] to-[#090c2c] px-3 py-3 shadow-[0_0_16px_rgba(91,67,255,0.35)] ${className}`}
    >
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lg text-slate-100 transition hover:bg-violet-500 hover:text-white"
          href={href}
          key={label}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
        >
          <Icon aria-hidden="true" />
        </a>
      ))}

      <button
        className="relative flex h-9 w-[62px] shrink-0 items-center rounded-full border border-violet-400/70 bg-[#050821] p-1 transition-colors"
        type="button"
        aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
        aria-pressed={isLight}
        onClick={onToggleTheme}
      >
        <span
          className={`grid h-7 w-7 place-items-center rounded-full bg-violet-600 text-white shadow-md transition-transform ${
            isLight ? 'translate-x-7' : 'translate-x-0'
          }`}
        >
          {isLight ? (
            <FaSun aria-hidden="true" className="text-sm" />
          ) : (
            <FaMoon aria-hidden="true" className="text-sm" />
          )}
        </span>
      </button>
    </div>
  );
}

export default SocialLinks;
