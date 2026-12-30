import { useState } from "react";
import {
  FaBriefcase,
  FaExternalLinkAlt,
  FaGlobe,
  FaGithub,
  FaLock,
  FaUser,
} from "react-icons/fa";
import appStorePreview from "../assets/appstore-preview.png";
import nextTechPreview from "../assets/nexttech-preview.png";
import electricianBookingPreview from "../assets/electrician-booking-preview.png";
import agricultureInfoPreview from "../assets/agriculture-info-preview.png";
import portfolioPreview from "../assets/portfolio-preview.png";
import libraryHubPreview from "../assets/library-hub-preview.png";
import hospitalPreview from "../assets/hospital-management-preview.png";
 

const projects = [
  {
    title: "NextTech Limited",
    category: "Office",
    description:
      "Currently underway: creating a website for NextTech Limited.",
    technologies: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
    role: "Office Project",
    preview: "nexttech",
    previewLabel: "NextTech Limited",
    previewImage: nextTechPreview,
    liveUrl: "https://nexttechproto.netlify.app/",
  },
  {
    title: "Professional Electrician Booking",
    category: "Personal",
    description: "A web project for booking professional electrician services.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
    role: "Personal Project",
    preview: "tasks",
    previewLabel: "Professional Electrician Booking",
    previewImage: electricianBookingPreview,
    githubUrl:
      "https://github.com/MdShajalalsojib/Professional-Electrician-Booking",
    liveUrl: "https://professional-electrician-booking.vercel.app/",
  },
  {
    title: "Portfolio Website",
    category: "Personal",
    description:
      "A responsive personal website created to showcase technical skills, featured projects, and academic achievements. Designed with a clean layout to make it easy for recruiters and collaborators to connect.",
    technologies: ["React", "Tailwind CSS", "JavaScript"," HTML", "CSS"],
    role: "Frontend Developer",
    preview: "portfolio",
    previewLabel: "My Portfolio",
    previewImage: portfolioPreview,
     githubUrl:"https://github.com/MdShajalalsojib/Md.Shajalal_Porfolio",
    liveUrl: "https://mdshajalal.netlify.app/",
  },
  {
    title: "Agriculture-Information-Service",
    category: "Personal",
    description:"An all-in-one Agriculture Information Service built with PHP, HTML, CSS, and JavaScript to connect users with vital crop and farming information.",
    technologies: ["JavaScript", "PHP", "MySQL", "HTML", "CSS"],
    role: "Full-Stack Developer",
    preview: "tasks",
    previewLabel: "Agriculture Information Service",
    previewImage: agricultureInfoPreview,
    githubUrl:"https://github.com/MdShajalalsojib/Agriculture-Information-Service_088",
     
  },
   {
    title: "AppStore",
    category: "Personal",
    description:
      "AppStore is a modern web application marketplace designed to help users discover, browse, and explore mobile and web applications across key everyday categories.",
    technologies: ["React", "JavaScript", "Firebase", "Tailwind CSS", "HTML", "CSS"],
    role: "Frontend Developer",
    preview: "weather",
    previewLabel: "AppStore",
    previewImage: appStorePreview,
     githubUrl:"https://github.com/MdShajalalsojib/Category_Lavender_Apps",
    liveUrl: "https://category-lavender-apps-zjx6-nine.vercel.app/",
  },
  
  {
    title: "Hospital Management System",
    category: "Personal",
    description:
      "A web-based platform for managing patient records, doctor schedules, appointments, and billing.",
    technologies: ["JavaScript", "HTML", "CSS"],
    role: "Frontend Developer ",
    preview: "hospital",
    previewLabel: "MediCare Hospital",
    previewImage: hospitalPreview,
    githubUrl:"https://github.com/MdShajalalsojib/Project/tree/main/Hospital_Management_System",
    liveUrl: "https://splendid-daffodil-453fd5.netlify.app/"
  },
   {
    title: "Library Hub",
    category: "Personal",
    description:
      "Library Hub lets users quickly search and browse books across five categories (Programming, Web Development, Novel, Science, History) with live counts",
    technologies: [ "JavaScript"," HTML", "CSS", "JSON"],
    role: "Frontend Developer",
    preview: "portfolio",
    previewLabel: "My Portfolio",
     previewImage: libraryHubPreview,
     githubUrl:"https://github.com/MdShajalalsojib/Project/tree/main/Online_Library_system",
    liveUrl: "https://papaya-buttercream-bbecf2.netlify.app/",
  },
   
   
   
  
   
];

const filters = [
  { name: "All Projects", icon: FaGlobe },
  { name: "Office", icon: FaBriefcase },
  { name: "Personal", icon: FaUser },
];

function ProjectPreview({ type, label, image, isPrivate }) {
  const isPersonal = ["portfolio", "tasks", "weather", "hospital"].includes(type);
  return (
    <div
      className={`project-preview project-preview--${type}`}
      aria-label={`${label} website preview`}
    >
      {image ? (
        <img
          className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] rounded-xl object-cover object-top"
          src={image}
          alt={`${label} website screenshot`}
        />
      ) : (
        <div className="project-browser">
          <div className="project-browser-bar">
            <span />
            <span />
            <span />
            <i> {label.toLowerCase().replaceAll(" ", "-")}.com</i>
          </div>
          <div className="project-site">
            <div className="project-site-nav">
              <b>
                {type === "nexttech"
                  ? "NEXTTECH LIMITED"
                  : type === "clinic"
                  ? "✚ WHITE CROSS"
                  : type === "casa"
                    ? "⌂ CASA VIVA"
                    : type === "tasks"
                      ? "✓ TASKFLOW"
                      : type === "weather"
                        ? "☼ WEATHER"
                        : type === "portfolio"
                          ? "✦ SHAJALAL"
                          : "◈ ASIA LMS"}
              </b>
              <span>Home　 About　 Services　 Contact</span>
              <small>Sign in</small>
            </div>
            <div className="project-site-content">
              <div className="project-site-copy">
                <small>
                  {type === "nexttech"
                    ? "WEBSITE IN PROGRESS"
                    : type === "clinic"
                    ? "YOUR HEALTH, OUR PRIORITY"
                    : type === "casa"
                      ? "FIND YOUR PLACE"
                      : type === "tasks"
                        ? "MAKE SPACE FOR YOUR BEST WORK"
                        : type === "weather"
                          ? "A CLEARER LOOK AT YOUR DAY"
                          : type === "portfolio"
                            ? "DEVELOPER · DESIGNER · BUILDER"
                            : "LEARN WITHOUT LIMITS"}
                </small>
                <strong>
                  {type === "nexttech"
                    ? "Technology for what's next."
                    : type === "clinic"
                    ? "Care you can count on."
                    : type === "casa"
                      ? "Find a home that feels like you."
                      : type === "tasks"
                        ? "Get things done, one step at a time."
                        : type === "weather"
                          ? "Your day, at a glance."
                          : type === "portfolio"
                            ? "Building thoughtful web experiences."
                            : "Grow your skills with expert courses."}
                </strong>
                <span className="project-site-button">Explore now&nbsp; →</span>
              </div>
              <div className="project-site-image">
                <span>
                  {type === "nexttech"
                    ? "N"
                    : type === "clinic"
                    ? "✚"
                    : type === "casa"
                      ? "⌂"
                      : type === "tasks"
                        ? "✓"
                        : type === "weather"
                          ? "☼"
                          : type === "portfolio"
                            ? "✦"
                            : "▱"}
                </span>
              </div>
            </div>
            <div className="project-site-bottom">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      )}
      {isPrivate && (
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
          <FaLock aria-hidden="true" /> Private
        </span>
      )}
      <span
        className={`absolute right-4 top-4 rounded-full bg-slate-950/70 px-3 py-1.5 text-sm font-semibold ${isPersonal ? "text-violet-300" : "text-blue-400"}`}
      >
        <FaBriefcase className="mr-1 inline" aria-hidden="true" />
        {isPersonal ? "Personal" : "Office"}
      </span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-700/50 bg-[#0c1422] transition duration-200 hover:-translate-y-1 hover:border-indigo-500/40">
      <ProjectPreview
        type={project.preview}
        label={project.previewLabel}
        image={project.previewImage}
        isPrivate={!project.githubUrl}
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold text-slate-100">{project.title}</h2>
        <p className="mt-3 min-h-[72px] text-base leading-6 text-slate-400">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-blue-300">
          {project.technologies.slice(0, 3).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
          {project.technologies.length > 3 && (
            <span className="rounded-md bg-[#111b2b] px-2">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        <p className="mt-4 inline-flex rounded-lg bg-blue-500/10 px-3 py-1.5 text-sm text-blue-300">
          <FaUser className="mr-2 mt-0.5" aria-hidden="true" />
          {project.role}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-700/50 pt-4">
          {project.githubUrl ? (
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-800/70 px-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub aria-hidden="true" /> GitHub code{" "}
              <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-800/40 px-3 text-sm font-medium text-slate-500">
              <FaGithub aria-hidden="true" /> Code private
            </span>
          )}
          {project.liveUrl ? (
            <a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600/15 px-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-600 hover:text-white"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaGlobe aria-hidden="true" /> Live demo{" "}
              <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-slate-800/40 px-3 text-sm font-medium text-slate-500">
              <FaGlobe aria-hidden="true" /> No live link
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const visibleProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      className="mx-auto max-w-[1340px] px-4 py-1 text-left sm:px-6"
      aria-labelledby="projects-title"
    >
      <header className="flex flex-col items-center gap-5 text-center">
        <h1
          id="projects-title"
          className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl"
        >
          Featured <span className="text-indigo-500">Projects</span>
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="max-w-3xl text-base leading-7 text-slate-400 sm:text-lg">
          A collection of my professional work and personal passion projects.
          Each project represents my commitment to quality and innovation.
        </p>
      </header>

      <div
        className="my-12 flex flex-wrap justify-center gap-3"
        role="group"
        aria-label="Filter projects"
      >
        {filters.map(({ name, icon: Icon }) => {
          const count =
            name === "All Projects"
              ? projects.length
              : projects.filter((project) => project.category === name).length;
          const selected = activeFilter === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveFilter(name)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-base font-semibold transition ${selected ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" : "bg-[#0c1422] text-slate-200 hover:bg-slate-800"}`}
            >
              <Icon aria-hidden="true" />
              {name} ({count})
            </button>
          );
        })}
      </div>

      {visibleProjects.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-slate-700/50 bg-[#0c1422] px-6 py-12 text-center text-slate-400">
          Personal projects will be added here soon.
        </p>
      )}
    </section>
  );
}

export default Projects;
