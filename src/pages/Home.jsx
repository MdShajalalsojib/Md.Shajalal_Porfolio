import Banner from '../components/Banner.jsx';
import About from './About.jsx';
import Education from './Education.jsx';
import Skills from './Skills.jsx';
import Contact from './Contact.jsx';

function Home() {
  return (
    <div className="-mx-6 -my-10 text-left">
      <Banner />
      <About/>
      <Skills />
      <Education />
      <Contact />
    </div>
  );
}

export default Home;
