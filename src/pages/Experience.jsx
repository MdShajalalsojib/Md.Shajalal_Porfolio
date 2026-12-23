import {
  FaBriefcase,
  FaCalendarAlt,
  FaCheck,
  FaMapMarkerAlt,
} from "react-icons/fa";

const experience = [
  {
    role: "Frontend Developer & Contributor",
    project: "Asia LMS",
    date: "Project contribution",
    place: "Web application",
    details: [
      "Contributed to a learning platform for course discovery and learning paths.",
      "Worked with product features for students and mentors.",
    ],
    skills: ["React", "Node.js", "MongoDB", "Express.js"],
  },
  {
    role: "Frontend Developer & Contributor",
    project: "Casa Viva",
    date: "Project contribution",
    place: "Real estate platform",
    details: [
      "Contributed to a property discovery and listing experience.",
      "Worked with a responsive React and Tailwind interface.",
    ],
    skills: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
  },
  {
    role: "Backend Developer & Frontend Contributor",
    project: "White Cross Clinic",
    date: "Project contribution",
    place: "Healthcare platform",
    details: [
      "Contributed to clinic services, test details, appointments, and doctor information.",
      "Worked across backend APIs and frontend features.",
    ],
    skills: ["Next.js", "Express.js", "MongoDB", "REST API"],
  },
];

export function ExperienceSection({ compact = false }) {
  return (
    <section
      className={`mx-auto max-w-[1100px] ${compact ? "py-12" : "py-1"} text-left`}
      aria-labelledby={compact ? "home-experience-title" : "experience-title"}
    >
      <header className="mb-12 flex flex-col items-center gap-5 text-center">
        <h1
          id={compact ? "home-experience-title" : "experience-title"}
          className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl"
        >
          Professional <span className="text-indigo-500">Journey</span>
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Selected project experience and the roles I contributed across the
          stack.
        </p>
      </header>
      <div className="relative mx-auto max-w-[900px] space-y-6 before:absolute before:bottom-8 before:left-3 before:top-8 before:w-px before:bg-blue-500 sm:before:left-1/2">
        {experience.map((item, index) => (
          <article
            key={item.project}
            className={`relative sm:w-[calc(50%-36px)] ${index % 2 ? "sm:ml-auto" : ""}`}
          >
            <span
              className={`absolute left-0 top-6 z-10 h-6 w-6 rounded-full border-4 border-white bg-blue-600 shadow-[0_0_0_3px_#0b1220] sm:left-auto ${index % 2 ? "sm:-left-[48px]" : "sm:-right-[48px]"}`}
              aria-hidden="true"
            />
            <div className="ml-10 overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422] sm:ml-0">
              <div
                className={`h-1.5 bg-gradient-to-r ${index === 1 ? "from-fuchsia-500 to-pink-500" : "from-blue-500 to-cyan-500"}`}
              />
              <div className="p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan-500 text-xl text-white">
                    <FaBriefcase aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-slate-100 sm:text-xl">
                      {item.role}
                    </h2>
                    <p className="mt-1 font-semibold text-blue-400">
                      {item.project}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <FaMapMarkerAlt aria-hidden="true" />
                    {item.place}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <FaCalendarAlt aria-hidden="true" />
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-5 font-bold text-slate-200">
                  Responsibilities
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-400">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <FaCheck
                        className="mt-1 shrink-0 text-blue-400"
                        aria-hidden="true"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return <ExperienceSection />;
}
export default Experience;
