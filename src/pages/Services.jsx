import {
  FaCode,
  FaDatabase,
  FaGlobe,
  FaLink,
  FaPalette,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router";

const services = [
  {
    icon: FaPalette,
    title: "Frontend Development",
    text: "Responsive, clean, and fast web interfaces using modern frontend tools and best practices.",
  },
  {
    icon: FaTools,
    title: "Backend Development",
    text: "Backend features, APIs, and server side logic for modern web applications.",
  },
  {
    icon: FaDatabase,
    title: "Database Design",
    text: "Organized data models and database integration for application features.",
  },
  {
    icon: FaGlobe,
    title: "Full Stack Projects",
    text: "Web solutions that connect user interfaces with backend application logic.",
  },
  {
    icon: FaLink,
    title: "REST API Development",
    text: "Clear API endpoints for web applications and connected services.",
  },
  {
    icon: FaCode,
    title: "Website Maintenance",
    text: "Bug fixes, updates, and improvements to existing web experiences.",
  },
];

export function ServicesSection({ compact = false }) {
  return (
    <section
      className={`mx-auto max-w-[1200px] rounded-3xl bg-[#050b23] px-5 py-10 text-left text-slate-100 sm:px-8 sm:py-14 ${compact ? "my-8" : ""}`}
      aria-labelledby={compact ? "home-services-title" : "services-title"}
    >
      {!compact && (
        <header className="mb-12 flex flex-col items-center gap-5 text-center">
          <h1
            id="services-title"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            My <span className="text-indigo-500">Services</span>
          </h1>
          <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
          <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Web development support for useful, responsive digital experiences.
          </p>
        </header>
      )}
      {compact && (
        <header className="mb-8 text-center">
          <h2
            id="home-services-title"
            className="text-3xl font-bold sm:text-4xl"
          >
            My <span className="text-indigo-500">Services</span>
          </h2>
          <p className="mt-3 text-slate-400">
            Ways I can help with your next web project.
          </p>
        </header>
      )}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="min-h-64 rounded-2xl border border-slate-700/50 bg-[#0c1422] p-7 transition hover:-translate-y-1 hover:border-indigo-500/40 sm:p-9"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl text-white shadow-lg shadow-indigo-950/40">
              <Icon aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-tight text-slate-100">
              {title}
            </h3>
            <p className="mt-4 text-base leading-8 text-slate-400">{text}</p>
          </article>
        ))}
      </div>
      {!compact && (
        <div className="mt-9 text-center">
          <Link
            to="/contact"
            className="inline-flex rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-600"
          >
            Discuss a project
          </Link>
        </div>
      )}
    </section>
  );
}

function Services() {
  return <ServicesSection />;
}
export default Services;
