import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiNetlify } from 'react-icons/si';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './index.css';

function App() {
  console.log('App Loaded');
  const [activeSection, setActiveSection] = useState('home');

  // Monitor scroll to identify which section is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200; // offset for threshold

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavLinkClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="app-container">
      {/* Background ambient light blobs */}
      <div className="ambient-blob-1"></div>
      <div className="ambient-blob-2"></div>

      {/* Navbar Component */}
      <Navbar activeSection={activeSection} handleNavLinkClick={handleNavLinkClick} />

      {/* Main Sections */}
      <main>
        <Hero setActiveSection={setActiveSection} />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-social">
            <a href="https://github.com/kanu2504" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/kanishka-jangid-353a36330/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://app.netlify.com/teams/kanu2504/projects" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Netlify">
              <SiNetlify />
            </a>
          </div>
          <div className="footer-text">
            <p>&copy; {new Date().getFullYear()} Kanishka Jangid. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
