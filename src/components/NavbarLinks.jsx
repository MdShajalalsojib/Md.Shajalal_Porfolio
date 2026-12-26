import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { FaChevronDown, FaHome, FaTimes } from "react-icons/fa";
import SocialLinks from "./SocialLinks.jsx";

const navigationItems = [
  { label: "Home", to: "/", icon: FaHome },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Experience", to: "/experience" },
  { label: "Coding", to: "/coding" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function NavbarLinks({ menuOpen, onNavigate, isLight, onToggleTheme }) {
  const { pathname } = useLocation();
  const currentPath =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  const [homeActivePath, setHomeActivePath] = useState("/");

  useEffect(() => {
    if (currentPath !== "/") return;

    const updateActiveSection = () => {
      const activationLine =
        (document.querySelector("header")?.getBoundingClientRect().height ?? 0) +
        48;
      let activePath = "/";

      document.querySelectorAll("[data-home-nav-section]").forEach((section) => {
        if (section.getBoundingClientRect().top <= activationLine) {
          activePath = section.dataset.homeNavSection;
        }
      });

      setHomeActivePath(activePath);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [currentPath]);

  const activePath = currentPath === "/" ? homeActivePath : currentPath;

  return (
    <>
      <nav
        className="ml-1 flex min-w-0 flex-1 items-center justify-center gap-0 max-[950px]:hidden"
        aria-label="Main navigation"
      >
        {navigationItems.map(({ label, to, icon: Icon }) => {
          const isActive = activePath === to;
          return (
            <NavLink
              className={() =>
                `inline-flex min-h-12 shrink-0 items-center justify-center gap-1 rounded-full px-2 text-[13px] font-medium no-underline transition-all duration-200 hover:-translate-y-0.5 max-[1200px]:px-1.5 ${
                  isActive
                    ? `relative rounded-none border-b-2 border-emerald-300 ${isLight ? "text-slate-950" : "text-white"}`
                    : isLight
                      ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                      : "text-slate-100 hover:bg-white/10 hover:text-white"
                }`
              }
              to={to}
              end={to === "/"}
              key={label}
              aria-current={isActive ? "page" : undefined}
            >
              {Icon && <Icon aria-hidden="true" className="text-[15px]" />}
              <span>{label}</span>
              <FaChevronDown
                aria-hidden="true"
                className="text-[9px] text-slate-400"
              />
            </NavLink>
          );
        })}
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <button
            className="absolute inset-0 h-full w-full cursor-default bg-slate-950/60"
            type="button"
            aria-label="Close navigation menu"
            onClick={onNavigate}
          />
          <aside
            id="side-navigation"
            className="absolute inset-y-0 right-0 flex h-dvh w-[min(88vw,400px)] flex-col bg-white p-6 text-slate-900 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="text-lg font-bold text-slate-900">Menu</p>
                <p className="mt-1 text-sm text-slate-500">Md. Shajalal</p>
              </div>
              <button
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-lg text-slate-700 transition hover:bg-slate-200"
                type="button"
                aria-label="Close navigation menu"
                onClick={onNavigate}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <nav
              className="mt-6 flex flex-col gap-2"
              aria-label="Side navigation"
            >
              {navigationItems.map(({ label, to, icon: Icon }) => {
                const isActive = activePath === to;
                return (
                  <NavLink
                    className={() =>
                      `flex min-h-12 items-center gap-3 rounded-xl px-4 text-sm font-medium no-underline transition-colors ${
                        isActive
                          ? "bg-violet-100 text-violet-800"
                          : "text-slate-700 hover:bg-slate-100"
                      }`
                    }
                    to={to}
                    end={to === "/"}
                    key={label}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {Icon && <Icon aria-hidden="true" className="text-base" />}
                    <span>{label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <SocialLinks
              isLight={isLight}
              onToggleTheme={onToggleTheme}
              className="mt-auto"
            />
          </aside>
        </div>
      )}
    </>
  );
}

export default NavbarLinks;
