import Banner from "../components/Banner.jsx";
import About from "./About.jsx";
import Education from "./Education.jsx";
import Skills from "./Skills.jsx";
import Contact from "./Contact.jsx";
import Projects from "./Projects.jsx";
import { CodingSection } from "./Coding.jsx";
import { ExperienceSection } from "./Experience.jsx";
import { ServicesSection } from "./Services.jsx";

function Home() {
  return (
    <div className="-mx-4 -my-8 text-left sm:-mx-6 sm:-my-10">
      <div data-home-nav-section="/">
        <Banner />
      </div>
      <div data-home-nav-section="/about">
        <About />
      </div>
      <div data-home-nav-section="/skills">
        <Skills />
      </div>
      <div data-home-nav-section="/projects">
        <Projects />
      </div>
      <div data-home-nav-section="/education">
        <Education />
      </div>
      <div data-home-nav-section="/experience">
        <ExperienceSection compact />
      </div>
      <div data-home-nav-section="/coding">
        <CodingSection compact />
      </div>
      <div data-home-nav-section="/services">
        <ServicesSection compact />
      </div>
      <div data-home-nav-section="/contact">
        <Contact />
      </div>
    </div>
  );
}

export default Home;
