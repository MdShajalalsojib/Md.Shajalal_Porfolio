const categories = [
  {
    title: "Frontend",
    icon: (
      <>
        <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
      </>
    ),
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="8" rx="2" />
        <rect x="3" y="13" width="18" height="8" rx="2" />
        <path d="M7 7h.01M7 17h.01" />
      </>
    ),
    skills: [
      "Node.js",
      "Python",
      "Java",
      "Express.js",
      "REST APIs",
      "Firebase",
    ],
  },
  {
    title: "Tools & Others",
    icon: (
      <>
        <path d="m14.5 6.5 3-3a5 5 0 0 1-6.1 6.1L6 15l3 3 5.4-5.4a5 5 0 0 0 6.1-6.1l-3 3" />
        <path d="m4 17 3 3m-4 1 2-2m2-2 2 2" />
        <path d="m5 5 5 5m-3-7 5 5" />
      </>
    ),
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Figma",
      "Postman",
      "MongoDB",
      "MySQL",
    ],
  },
];

const problemSolving = [
  "Data Structures",
  "Algorithms",
  "Competitive Programming",
  "Codeforces",
  "HackerRank",
];

function SkillCard({ title, icon, skills }) {
  return (
    <article className="min-h-[367px] min-w-0 flex-1 basis-full rounded-2xl border border-slate-700/50 bg-[#0c1422] p-[30px] transition duration-200 hover:-translate-y-1 hover:border-indigo-500/40 sm:basis-[calc(50%-0.625rem)] lg:basis-[calc((100%-4.5rem)/4)]">
      <div className="mb-5 flex items-center gap-3.5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-indigo-950/40 [&_svg]:h-6 [&_svg]:w-6 [&_svg]:stroke-current [&_svg]:stroke-[2]">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {icon}
          </svg>
        </span>
        <h2 className="text-xl font-semibold leading-tight text-slate-100">
          {title}
        </h2>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-[#111b2b] px-3.5 py-1.5 text-sm text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

function Skills() {
  return (
    <section className="mx-auto flex max-w-[1340px] flex-col gap-16 px-4 py-1 text-left sm:px-6">
      <header className="flex flex-col items-center gap-5 text-center">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300 [&_svg]:h-6 [&_svg]:w-6 [&_svg]:stroke-current [&_svg]:stroke-[1.8]">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" />
            </svg>
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
            Tech <span className="text-indigo-500">Stack</span>
          </h1>
        </div>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Technologies and tools I work with to build scalable, modern
          applications.
        </p>
      </header>

      <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
        {categories.map((category) => (
          <SkillCard key={category.title} {...category} />
        ))}
        <SkillCard
          title="Problem Solving"
          skills={problemSolving}
          icon={
            <>
              <path d="M12 3a3.2 3.2 0 0 0-5.8 1.9 3.5 3.5 0 0 0-2.1 5.8 3.6 3.6 0 0 0 1.3 6.1A3.3 3.3 0 0 0 12 19V3Z" />
              <path d="M12 3a3.2 3.2 0 0 1 5.8 1.9 3.5 3.5 0 0 1 2.1 5.8 3.6 3.6 0 0 1-1.3 6.1A3.3 3.3 0 0 1 12 19V3Z" />
              <path d="M8 8h1m-2 4h2m-1 4h2m6-8h-1m2 4h-2m1 4h-2" />
            </>
          }
        />
      </div>
    </section>
  );
}

export default Skills;
