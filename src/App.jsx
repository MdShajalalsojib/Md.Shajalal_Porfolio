import { Route, Routes } from "react-router";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Education from "./pages/Education.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Skills from "./pages/Skills.jsx";
import Footer from "./components/Footer.jsx";
import Experience from "./pages/Experience.jsx";
import Coding from "./pages/Coding.jsx";
import Services from "./pages/Services.jsx";

const App = () => {
  const [isLight, setIsLight] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const pages = {
      "/": {
        title: "Md. Shajalal (Md Shahjalal Sojib) | Web Developer Portfolio",
        description:
          "Md. Shajalal, also searched as Shajalal or Md Shahjalal Sojib, is a web developer. Explore his portfolio, projects, skills, and services.",
      },
      "/about": {
        title: "About Md. Shajalal | Web Developer",
        description:
          "Learn about Md. Shajalal, also known as Shajalal and Md Shahjalal Sojib, and his background in web development, React, Next.js, and full stack technologies.",
      },
      "/skills": {
        title: "Web Development Skills | Md. Shajalal",
        description:
          "View Md. Shajalal's skills in React, Next.js, TypeScript, JavaScript, Tailwind CSS, Node.js, Express, databases, and web development tools.",
      },
      "/projects": {
        title: "Web Development Projects | Md. Shajalal",
        description:
          "Browse web development projects by Md. Shajalal, including responsive websites and full stack applications built with modern technologies.",
      },
      "/education": {
        title: "Education | Md. Shajalal",
        description:
          "Explore Md. Shajalal's education, academic background, and coursework related to software and web development.",
      },
      "/experience": {
        title: "Development Experience | Md. Shajalal",
        description:
          "See Md. Shajalal's web development experience, project work, and practical experience building modern applications.",
      },
      "/coding": {
        title: "Coding Profiles | Md. Shajalal",
        description:
          "Find Md. Shajalal's coding and professional profiles, including GitHub, HackerRank, and LinkedIn.",
      },
      "/services": {
        title: "Web Development Services | Md. Shajalal",
        description:
          "Explore Md. Shajalal's web development services, including frontend development, backend APIs, database design, and website maintenance.",
      },
      "/contact": {
        title: "Contact Md. Shajalal | Web Developer",
        description:
          "Contact Md. Shajalal to discuss a web development project, React or full stack application, website, or API development.",
      },
    };
    const normalizedPath = pathname.replace(/\/$/, "") || "/";
    const page = pages[normalizedPath] ?? pages["/"];
    const canonicalUrl = `https://md-shajalal-porfolio.vercel.app${normalizedPath}`;

    document.title = page.title;
    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.append(descriptionTag);
    }
    descriptionTag.content = page.description;

    const updateMetaProperty = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.append(tag);
      }
      tag.content = content;
    };
    updateMetaProperty("og:title", page.title);
    updateMetaProperty("og:description", page.description);
    updateMetaProperty("og:url", canonicalUrl);

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.rel = "canonical";
      document.head.append(canonicalTag);
    }
    canonicalTag.href = canonicalUrl;
  }, [pathname]);

  return (
    <div
      id="top"
      data-theme={isLight ? "light" : "dark"}
      className={`min-h-screen min-w-[320px] font-sans ${
        isLight ? "bg-slate-50 text-slate-900" : "bg-[#050b23] text-[#f5f7ff]"
      }`}
    >
      <Navbar
        isLight={isLight}
        onToggleTheme={() => setIsLight((current) => !current)}
      />
      <main className="min-h-[calc(100vh-78px)] px-4 py-8 text-center sm:px-6 sm:py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/coding" element={<Coding />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
