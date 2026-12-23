import { Route, Routes } from 'react-router';
import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Education from './pages/Education.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Skills from './pages/Skills.jsx';
import Footer from './components/Footer.jsx';
import Experience from './pages/Experience.jsx';
import Coding from './pages/Coding.jsx';
import Services from './pages/Services.jsx';

const App = () => {
  const [isLight, setIsLight] = useState(false);

  return (
    <div
      id="top"
      className={`min-h-screen min-w-[320px] font-sans ${
        isLight
          ? 'bg-slate-50 text-slate-900'
          : 'bg-[#050b23] text-[#f5f7ff]'
      }`}
    >
      <Navbar
        isLight={isLight}
        onToggleTheme={() => setIsLight((current) => !current)}
      />
      <main className="min-h-[calc(100vh-78px)] px-6 py-10 text-center">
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
