import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero({ setActiveSection }) {
  const words = ['Website Developer','MERN Stack Developer', 'React.js', 'Node.js / Express'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const handleType = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(90);
        
        if (currentText === fullWord) {
          setTypingSpeed(1800); // Wait at the end of word
          setIsDeleting(true);
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(45);
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(400); // Brief pause before starting next word
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const handleNavigate = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  return (
    <section id="home" className="home-section container">
      <div className="hero-content animate-fade-in">
        <div className="badge-glow">
          <Sparkles className="badge-icon" size={16} />
          <span>Available for Freelance & Full-time Roles</span>
        </div>
        
        <h1 className="hero-title">
          Hi, I'm <span className="text-gradient">Kanishka Jangid</span>
        </h1>

        <h2 className="hero-subtitle">
          Website Developer — <span className="typing-text">{currentText}</span>
          <span className="cursor">|</span>
        </h2>

        <p className="hero-description">
          MCA student from Jodhpur, Rajasthan. I enjoy building web applications, learning new technologies, and creating practical projects that solve real problems.
        </p>

        <div className="hero-cta">
          <button 
            className="btn-primary"
            onClick={() => handleNavigate('projects')}
          >
            Explore My Work <ArrowRight size={18} />
          </button>
          <button 
            className="btn-secondary"
            onClick={() => handleNavigate('contact')}
          >
            Get In Touch <Mail size={18} />
          </button>
        </div>
      </div>

      <div className="hero-stats animate-fade-in">
        <div className="stat-card glass-panel">
          <h3>Student</h3>
          <p>MCA (in progress)</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Location</h3>
          <p>Jodhpur, Rajasthan</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Focus</h3>
          <p>Web Development</p>
        </div>
      </div>
    </section>
  );
}
