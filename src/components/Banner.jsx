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

const technologies = [
  { name: "React", icon: FaReact, color: "text-cyan-300" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
  { name: "Node.js", icon: FaNodeJs, color: "text-lime-400" },
  { name: "Python", icon: FaPython, color: "text-amber-300" },
  { name: "Java", icon: FaJava, color: "text-orange-300" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
];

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
      className="relative isolate min-h-[570px] overflow-hidden bg-[#031a31] text-white sm:min-h-[630px] lg:min-h-[min(680px,calc(100vh-80px))]"
      aria-labelledby="banner-title"
    >
      <img
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        src="https://i.ibb.co.com/8nCGhWV1/Modern-Green-University-Campus.png"
        alt=""
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(2,15,36,.91)_0%,rgba(2,20,43,.84)_40%,rgba(1,31,54,.34)_69%,rgba(3,31,59,.06)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(0deg,rgba(2,15,34,.35),transparent_28%,transparent_72%,rgba(2,15,34,.12))]" />
      <div className="pointer-events-none absolute bottom-[-145px] right-[-65px] z-[2] h-72 w-[58%] -rotate-[24deg] border-t-[22px] border-lime-400/90 shadow-[0_-8px_35px_rgba(46,255,79,.45)] sm:bottom-[-170px] sm:h-80" />

      <div className="relative z-[5] mx-auto grid min-h-[570px] w-full max-w-[1600px] grid-cols-1 items-center px-6 pb-9 pt-7 sm:min-h-[630px] sm:px-10 lg:min-h-[min(680px,calc(100vh-80px))] lg:grid-cols-[1.12fr_.88fr] lg:px-14 xl:px-20">
        <div className="relative z-10 max-w-[850px] pb-4 lg:py-5">
          <div
            className="mb-2 flex min-h-12 items-center gap-3 sm:min-h-14"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="hidden h-px w-8 bg-lime-400/80 sm:block" />
            <span
              key={terms[activeTerm]}
              className="animate-[term-pop_.38s_ease-out] text-xl font-semibold tracking-wide text-lime-300 sm:text-2xl lg:text-[28px]"
            >
              {terms[activeTerm]}
            </span>
            <span className="h-px w-12 bg-gradient-to-r from-lime-400/80 to-transparent sm:w-20" />
          </div>
          <h1
            id="banner-title"
            className="mt-1 text-[clamp(2.4rem,5.2vw,4.7rem)] font-black leading-[1.04] tracking-[-.045em]"
          >
            <span className="relative inline-block pb-2 text-white drop-shadow-[0_3px_12px_rgba(0,0,0,.42)] after:absolute after:bottom-0 after:left-0 after:h-1 after:w-[72%] after:rounded-full after:bg-gradient-to-r after:from-lime-300 after:to-emerald-400 after:shadow-[0_0_12px_rgba(74,255,117,.55)]">
              Md. Shajalal
            </span>
          </h1>
          <p className="mt-4 text-xl font-medium leading-tight sm:text-2xl lg:text-[32px]">
            Computer Science Engineering{" "}
          </p>
          <p className="mt-4 max-w-[720px] border-l-[5px] border-lime-400 py-1 pl-4 text-left text-base leading-[1.45] text-slate-100 sm:mt-5 sm:pl-5 sm:text-lg lg:text-[18px]">
            I’m a passionate CSE student at Green University of Bangladesh,
            <br className="hidden xl:block" /> who loves to build modern web
            applications,
            <br className="hidden xl:block" /> explore new technologies and turn
            ideas into reality.
          </p>

          <div
            className="mt-5 flex flex-wrap gap-3 sm:gap-4"
            aria-label="Technologies"
          >
            {technologies.map(({ name, icon: Icon, color }) => (
              <span
                key={name}
                title={name}
                className="grid h-[52px] w-[52px] place-items-center rounded-[15px] border border-white/20 bg-slate-950/60 text-[30px] shadow-[inset_0_0_14px_rgba(34,211,238,.12),0_5px_15px_rgba(0,0,0,.24)] backdrop-blur-sm sm:h-[60px] sm:w-[60px] sm:text-[35px]"
              >
                <Icon className={color} aria-hidden="true" />
                <span className="sr-only">{name}</span>
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3 sm:mt-5 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 px-6 text-base font-bold text-slate-950 shadow-[0_0_22px_rgba(61,255,106,.28)] transition hover:-translate-y-0.5 sm:min-h-[58px] sm:px-8 sm:text-lg"
            >
              <FaRocket aria-hidden="true" /> View My Projects{" "}
              <FaArrowRight aria-hidden="true" />
            </a>
            <a
              href="https://drive.google.com/drive/folders/1TZDpDt5Ijcd1_AMlbkOQuT8Dwuovn9pK"
              download
              className="inline-flex min-h-[50px] items-center gap-3 rounded-full border-2 border-lime-400 px-6 text-base font-semibold text-white shadow-[0_0_12px_rgba(61,255,106,.15)] transition hover:bg-lime-400/10 sm:min-h-[58px] sm:px-7 sm:text-lg"
            >
              <FaDownload aria-hidden="true" /> Download CV
            </a>
          </div>

          <div className="mt-5 grid max-w-[850px] grid-cols-1 gap-3 rounded-[18px] border border-lime-400/60 bg-[#04162c]/75 px-4 py-3 text-left shadow-[0_8px_24px_rgba(0,0,0,.18)] backdrop-blur-md sm:mt-5 sm:grid-cols-[1fr_1fr_1.25fr] sm:gap-0 sm:px-2 sm:py-2">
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

        <div className="pointer-events-none absolute bottom-0 right-[-4%] z-0 hidden h-[96%] w-[54%] items-end justify-center lg:flex">
          <img
            className="h-full max-h-[680px] w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,.52)]"
            src="https://i.ibb.co.com/NgYHL3BB/Confident-Corporate-Portrait-Sticker.png"
            alt=""
            aria-hidden="true"
          />
        </div>
        <img
          className="pointer-events-none absolute bottom-0 right-[-10%] z-0 h-[47%] max-h-[420px] w-[66%] object-contain object-bottom drop-shadow-[0_12px_25px_rgba(0,0,0,.4)] lg:hidden"
          src="https://i.ibb.co.com/NgYHL3BB/Confident-Corporate-Portrait-Sticker.png"
          alt=""
          aria-hidden="true"
        />
      </div>
    </section>
  );
}

export default Banner;
