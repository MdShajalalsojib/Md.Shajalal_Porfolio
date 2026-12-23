import Banner from '../components/Banner.jsx';
import About from './About.jsx';
import Education from './Education.jsx';
import Skills from './Skills.jsx';
import Contact from './Contact.jsx';
import Projects from './Projects.jsx';
import { CodingSection } from './Coding.jsx';
import { ExperienceSection } from './Experience.jsx';
import { ServicesSection } from './Services.jsx';

function Home() {
  return (
    <div className="-mx-6 -my-10 text-left">
      <Banner />
      <About/>
      <Skills />
       <Projects />
       <Education />
      <ExperienceSection compact />
      <CodingSection compact />
      <ServicesSection compact />
      <Contact />
      
    </div>
  );
}

export default Home;
