import {
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaSchool,
  FaStar,
  FaTrophy,
  FaUniversity,
  FaExternalLinkAlt,
} from "react-icons/fa";

const universityCourses = [
  ["Data Structures", "Algorithms", "Object Oriented Programming"],
  ["Database Management Systems", "Data Mining"],
  ["Software Engineering", "Artificial Intelligence"],
  ["Computer Networks", "Web Development", "Machine Learning"],
];

function SchoolCard({ level, title, color, detail, certificateUrl }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422] text-left transition duration-200 hover:-translate-y-1 hover:border-indigo-500/40">
      <div className={`h-1.5 bg-gradient-to-r ${color}`} />
      <div className="flex items-start gap-5 p-6 sm:p-8">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white [&_svg]:h-7 [&_svg]:w-7 [&_svg]:stroke-current [&_svg]:stroke-[1.8]`}
        >
          <FaSchool aria-hidden="true" />
        </span>
        <div>
          <p className="mb-1 text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            {level}
          </p>
          <h2 className="text-xl font-bold leading-snug text-slate-100 sm:text-2xl">
            {title}
          </h2>
          <p className="mt-2 text-slate-400">Science</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <FaCalendarAlt
              className="h-4 w-4 text-blue-500"
              aria-hidden="true"
            />
            {detail}
          </p>
          <a
            href={certificateUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            View Certificate
            <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Education() {
  return (
    <section className="mx-auto flex max-w-[1340px] flex-col gap-12 px-4 py-1 text-left sm:px-6">
      <header className="flex flex-col items-center gap-5 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Academic <span className="text-indigo-500">Journey</span>
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          My educational background and academic achievements that shaped my
          technical foundation.
        </p>
      </header>

      <div className="flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-lg font-semibold text-white">
          <FaUniversity className="h-5 w-5" aria-hidden="true" />
          University
        </span>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1fr]">
        <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422] text-left">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600" />
          <div className="p-6 sm:p-[30px]">
            <div className="flex min-w-0 items-start gap-4 sm:gap-5">
              <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white [&_svg]:h-9 [&_svg]:w-9 [&_svg]:stroke-current [&_svg]:stroke-[2]">
                <FaUniversity aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-2xl font-bold leading-snug text-slate-100">
                  BSC in Computer Science &amp; Engineering
                </h2>
                <p className="mt-1 text-lg font-semibold text-blue-400">
                  Green University of Bangladesh
                </p>
                <p className="text-slate-400">Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-3 text-slate-200">
              <FaCalendarAlt
                className="h-5 w-5 text-blue-500"
                aria-hidden="true"
              />
              Dec, 2022 - Jan 2027
            </div>
            <div className="mt-4 flex items-center gap-3 font-semibold text-slate-100">
              <FaStar className="h-5 w-5 text-amber-400" aria-hidden="true" />
              CGPA: 3.07/4.00
            </div>
            <h3 className="mt-8 flex items-center gap-3 text-lg font-bold text-slate-100">
              <FaTrophy className="h-6 w-6 text-amber-400" aria-hidden="true" />
              Key Achievements
            </h3>
            <ul className="mt-4 space-y-3 text-slate-400">
              {[
                "Excellence Academic Award (Multiple semesters)",
                "Dean's List Award - 3 consecutive semesters",
                "3rd Position - Intra University Programming Contest 2023",
              ].map((item) => (
                <li key={item} className="flex min-w-0 items-start gap-2">
                  <FaCheckCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422] text-left">
          <h2 className="flex items-center gap-3 border-b border-slate-700/50 px-7 py-5 text-xl font-bold text-slate-100">
            <FaBookOpen className="h-6 w-6 text-blue-500" aria-hidden="true" />
            Relevant Coursework
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 p-7 sm:grid-cols-2 sm:p-11">
            {universityCourses
              .flatMap((row) => row)
              .map((course, index) => (
                <div key={course}>
                  <p className="text-base text-slate-100">{course}</p>
                  <p className="mt-1.5 text-sm text-blue-500">
                    Grade:{" "}
                    {
                      ["A", "B+", "A", "A-", "B+", "A", "B+", "A", "A+", "A+"][
                        index
                      ]
                    }
                  </p>
                </div>
              ))}
          </div>
        </article>
      </div>

      <div className="flex justify-center pt-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3 text-lg font-semibold text-white">
          <FaSchool className="h-5 w-5" aria-hidden="true" />
          School &amp; College
        </span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <SchoolCard
          level="Higher Secondary Certificate"
          title="National Model College, Noakhali"
          detail="2021"
          color="from-blue-500 to-indigo-600"
          certificateUrl="https://drive.google.com/drive/folders/1P2MKJ9ixCpXzdEDrwzQVwRXHtYfhcmZx"
        />
        <SchoolCard
          level="Secondary School Certificate"
          title="Khaguria High School, Lakshmipur"
          detail="2019"
          color="from-indigo-500 to-violet-600"
          certificateUrl="https://drive.google.com/drive/folders/1vv5LEagYq78rQOZ0BVxTEyIaF8gb2Zh1"
        />
      </div>
    </section>
  );
}

export default Education;
