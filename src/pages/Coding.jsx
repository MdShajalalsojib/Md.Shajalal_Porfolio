import {
  FaCode,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const profiles = [
  {
    name: "GitHub",
    handle: "View repositories",
    icon: FaGithub,
    color: "bg-slate-700",
    accent: "bg-slate-600",
    href: "https://github.com/MdShajalalsojib",
    stats: [
      ["Focus", "Projects"],
      ["Stack", "Web"],
    ],
  },
  {
    name: "LinkedIn",
    handle: "Connect professionally",
    icon: FaLinkedin,
    color: "bg-blue-600",
    accent: "bg-blue-600",
    href: "https://www.linkedin.com/in/md-shahjalal-sojib-327578352?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    stats: [
      ["Focus", "Technology"],
      ["Network", "Professional"],
    ],
  },
  {
    name: "HackerRank",
    handle: "Competitive programming",
    icon: FaCode,
    color: "bg-red-600",
    accent: "bg-red-600",
    href: "https://www.hackerrank.com/profile/shahjalalsojib01",
    stats: [
      ["Focus", "Algorithms"],
      ["Practice", "Problem solving"],
    ],
  },
];

export function CodingSection({ compact = false }) {
  return (
    <section
      className={`mx-auto max-w-[1250px] px-4 sm:px-6 ${compact ? "py-12" : "py-1"} text-left`}
      aria-labelledby={compact ? "home-coding-title" : "coding-title"}
    >
      <header className="mb-12 flex flex-col items-center gap-5 text-center">
        <h1
          id={compact ? "home-coding-title" : "coding-title"}
          className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl"
        >
          Coding <span className="text-indigo-500">Profiles</span>
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          My presence across coding and professional platforms. Connect with me
          and follow my development journey.
        </p>
      </header>
      <div className="grid items-start gap-5 md:grid-cols-3">
        {profiles.map(
          ({ name, handle, icon: Icon, color, accent, href, stats }) => (
            <article
              key={name}
              className="overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422]"
            >
              <div className={`h-2 ${accent}`} />
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <span
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${color} text-2xl text-white`}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-slate-100">{name}</h2>
                    <p className="mt-1 truncate text-sm text-slate-400">
                      {handle}
                    </p>
                  </div>
                </div>
                <dl className="mt-5 space-y-2.5 text-sm">
                  {stats.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3">
                      <dt className="text-slate-400">{label}</dt>
                      <dd className="font-semibold text-slate-200">{value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-800/70 text-sm font-semibold text-slate-200 transition hover:bg-indigo-600 hover:text-white"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Profile{" "}
                  <FaExternalLinkAlt className="text-xs" aria-hidden="true" />
                </a>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

function Coding() {
  return <CodingSection />;
}
export default Coding;
