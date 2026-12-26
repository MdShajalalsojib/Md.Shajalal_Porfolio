import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaDownload,
  FaGraduationCap,
  FaJava,
  FaMapMarkerAlt,
  FaNodeJs,
  FaPython,
  FaReact,
  FaRocket,
} from "react-icons/fa";
import { SiMongodb, SiNextdotjs, SiTailwindcss } from "react-icons/si";
import { Link } from "react-router";

const technologies = [
  { name: "React", icon: FaReact, color: "text-cyan-300" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
  { name: "Node.js", icon: FaNodeJs, color: "text-lime-400" },
  { name: "Python", icon: FaPython, color: "text-amber-300" },
  { name: "Java", icon: FaJava, color: "text-orange-300" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
];

const bannerButtonClass =
  "inline-flex min-h-[50px] items-center gap-3 rounded-full border-2 border-emerald-300 px-6 text-base font-bold text-white shadow-[0_0_14px_rgba(52,211,153,.12)] transition hover:-translate-y-0.5 hover:bg-emerald-300/10 hover:shadow-[0_0_22px_rgba(52,211,153,.24)] sm:min-h-[58px] sm:px-8 sm:text-lg";

function Banner() {
  const terms = [
    "Full-Stack Developer",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Mining",
  ];
  const [activeTerm, setActiveTerm] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTerm((current) => (current + 1) % terms.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      className="relative isolate min-h-[570px] overflow-hidden bg-[radial-gradient(ellipse_at_78%_20%,rgba(16,185,129,.12),transparent_38%),radial-gradient(ellipse_at_15%_80%,rgba(99,102,241,.18),transparent_45%),linear-gradient(110deg,#071431_0%,#12103d_52%,#06132e_100%)] text-white sm:min-h-[630px] lg:min-h-[min(680px,calc(100vh-80px))]"
      aria-labelledby="banner-title"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(0deg,rgba(2,8,24,.32),transparent_30%,transparent_75%,rgba(2,8,24,.1))]"
        aria-hidden="true"
      />
      <div className="relative z-[5] mx-auto grid min-h-[570px] w-full max-w-[1600px] grid-cols-1 items-center px-6 pb-9 pt-7 sm:min-h-[630px] sm:px-10 lg:min-h-[min(680px,calc(100vh-80px))] lg:grid-cols-[1.12fr_.88fr] lg:px-14 xl:px-20">
        <div className="relative z-10 max-w-[850px] pb-4 lg:py-5">
          <div
            className="mb-2 flex min-h-12 items-center gap-3 sm:min-h-14"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="hidden h-px w-8 bg-emerald-300/90 sm:block" />
            <span
              key={terms[activeTerm]}
              className="animate-[term-pop_.38s_ease-out] text-xl font-semibold tracking-wide text-emerald-300 sm:text-2xl lg:text-[28px]"
            >
              {terms[activeTerm]}
            </span>
            <span className="h-px w-12 bg-gradient-to-r from-emerald-300/80 to-transparent sm:w-20" />
          </div>
          <h1
            id="banner-title"
            className="mt-1 text-[clamp(2rem,4.2vw,3.8rem)] font-black leading-[1.04] tracking-[-.045em] drop-shadow-[0_8px_24px_rgba(2,8,24,.24)]"
          >
            <span className="relative inline-block pb-2   after:absolute after:bottom-0 after:left-0 after:h-1 after:w-[72%] after:round">
              Md. Shajalal
            </span>
          </h1>
          <p className="mt-4 text-xl font-medium leading-tight sm:text-2xl lg:text-[32px]">
            Computer Science Engineering{" "}
          </p>
          <p className="mt-4 max-w-[720px] border-l-[3px] border-emerald-300 py-1 pl-4 text-left text-base leading-[1.55] text-slate-100 sm:mt-5 sm:pl-5 sm:text-lg lg:text-[18px]">
            I’m a passionate CSE student at Green University of Bangladesh,
            <br className="hidden xl:block" /> who loves to build modern web
            applications,
            <br className="hidden xl:block" /> explore new technologies and turn
            ideas into reality.
          </p>

           

          <div className="mt-5 flex flex-wrap gap-3 sm:mt-5 sm:gap-4">
            <Link
              to="/projects"
              className={bannerButtonClass}
            >
              <FaRocket aria-hidden="true" /> View My Projects{" "}
              <FaArrowRight aria-hidden="true" />
            </Link>
            <a
              href="https://drive.google.com/drive/folders/1TZDpDt5Ijcd1_AMlbkOQuT8Dwuovn9pK"
              download
              className={bannerButtonClass}
            >
              <FaDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="mt-5 grid max-w-[850px] grid-cols-1 gap-3 rounded-[18px] border border-indigo-200/20 bg-[#080f2c]/70 px-4 py-3 text-left shadow-[0_12px_32px_rgba(2,8,24,.24)] backdrop-blur-md sm:mt-5 sm:grid-cols-[1fr_1fr_1.25fr] sm:gap-0 sm:px-2 sm:py-2">
            <div className="flex items-center gap-3 px-2 sm:px-3">
              <FaGraduationCap className="shrink-0 text-3xl text-white" />
              <p className="text-sm leading-tight sm:text-base">
                B.Sc. in CSE
                <br />
                Green University
                <br className="hidden sm:block" /> of Bangladesh
              </p>
            </div>
            <div className="flex items-center gap-3 border-white/20 px-2 sm:border-l sm:border-r sm:px-5">
              <FaMapMarkerAlt className="shrink-0 text-3xl text-lime-400" />
              <p className="text-sm leading-tight sm:text-base">
                Dhaka, Bangladesh
                <br />
                <span className="text-slate-300">My Home</span>
              </p>
            </div>
            <a
              href="mailto:mdshahjalalsojib@gmail.com"
              className="flex min-w-0 items-center gap-2 px-2 text-white no-underline sm:px-3"
            >
              <span className="shrink-0 text-2xl sm:text-3xl">✉️</span>
              <p className="min-w-0 break-all text-xs leading-tight sm:text-sm">
                mdshahjalalsojib@gmail.com
                <br />
              </p>
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[96%] w-[44%] overflow-hidden lg:block [mask-image:linear-gradient(90deg,transparent_0%,black_14%,black_100%)]">
          <img
            className="h-full max-h-[680px] w-full object-cover object-[center_12%] drop-shadow-[0_12px_24px_rgba(0,0,0,.52)]"
            src="https://i.ibb.co.com/F4HfWwhR/Polished-Corporate-Portrait-with-Blue-Gradient-Backdrop-1.png"
            alt=""
            aria-hidden="true"
          />
        </div>
         
      </div>
    </section>
  );
}

export default Banner;
