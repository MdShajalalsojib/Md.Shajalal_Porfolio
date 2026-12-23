import {
  FaArrowDown,
  FaCode,
  FaGraduationCap,
  FaMapMarkerAlt,
} from "react-icons/fa";

const highlights = [
  { label: "Focus", value: "Full-stack development", icon: FaCode },
  {
    label: "Studies",
    value: "Computer Science & Engineering",
    icon: FaGraduationCap,
  },
  {
    label: "Based in",
    value: "Namapara, Khilkhet, Dhaka, Bangladesh",
    icon: FaMapMarkerAlt,
  },
];

function About() {
  return (
    <section
      className="mx-auto max-w-6xl px-1 py-8 text-left sm:py-12 lg:py-16"
      aria-labelledby="about-title"
    >
      <header className="mb-10 text-center sm:mb-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[.28em] text-cyan-300">
          A little about me
        </p>
        <h1
          id="about-title"
          className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          About <span className="text-cyan-300">Me</span>
        </h1>
        <div className="mx-auto mt-4 h-px w-20 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
      </header>

      <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-12">
        <div className="space-y-5 text-[15px] font-light leading-7 text-slate-300 sm:text-base sm:leading-8">
          <p>
            I’m <span className="font-medium text-white">Md. Shajalal</span>, a
            Computer Science and Engineering student at Green University of
            Bangladesh. I enjoy turning ideas into thoughtful, useful web
            experiences.
          </p>
          <p>
            My interests span{" "}
            <span className="text-cyan-300">
              full-stack development, artificial intelligence, machine learning,
              and data mining
            </span>
            . I’m always learning, building projects, and exploring how
            technology can solve practical problems.
          </p>
          <p>
            I value clear design, steady improvement, and code that is easy to
            understand. I’m currently growing my skills across modern web
            technologies and looking for opportunities to contribute to
            meaningful projects.
          </p>

          <a
            href="/projects"
            className="mt-2 inline-flex items-center gap-2 border-b border-cyan-300/50 pb-1 text-sm font-medium text-cyan-200 transition hover:border-cyan-200 hover:text-white"
          >
            Explore my work{" "}
            <FaArrowDown
              className="rotate-[-45deg] text-xs"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-[#09111e]/90 shadow-[0_24px_70px_rgba(0,0,0,.24)]">
          <div className="flex h-12 items-center gap-2 border-b border-slate-700/60 px-5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
            <span className="ml-3 font-mono text-xs text-slate-500">
              sojib@portfolio <span className="text-slate-600">~</span>
            </span>
          </div>
          <div className="space-y-5 px-5 py-6 font-mono text-[13px] leading-6 sm:px-7 sm:py-7 sm:text-sm">
            <div>
              <p className="mb-1 text-emerald-300">
                <span className="text-cyan-300">$</span> whoami
              </p>
              <p className="pl-4 text-slate-200">
                Md Shajalal - Full Stack Developer @ NextTech Limited BSc in
                CSE, Green University of Bangladesh
              </p>
            </div>
            <div>
              <p className="mb-1 text-emerald-300">
                <span className="text-cyan-300">$</span> currently-learning
              </p>
              <p className="pl-4 text-slate-300">
                React.js • Next.js • Python • Java • Node.js • Tailwind
              </p>
            </div>
            <div>
              <p className="mb-1 text-emerald-300">
                <span className="text-cyan-300">$</span> location
              </p>
              <p className="pl-4 text-slate-300">
                Namapara, Khilkhet,Dhaka, Bangladesh
              </p>
            </div>
            <div className="flex items-center gap-2 border-t border-slate-700/60 pt-4">
              <span className="text-cyan-300">$</span>
              <span
                className="h-4 w-px animate-pulse bg-cyan-300"
                aria-hidden="true"
              />
              <span className="sr-only">Ready for the next command</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
        {highlights.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-900/40 px-4 py-3.5"
          >
            <Icon
              className="shrink-0 text-lg text-cyan-300"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[.18em] text-slate-500">
                {label}
              </p>
              <p className="truncate text-sm text-slate-200">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
