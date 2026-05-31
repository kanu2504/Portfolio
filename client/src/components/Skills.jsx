import React from 'react';
import { FaHtml5, FaCss3Alt, FaPhp, FaReact, FaNodeJs, FaGithub } from 'react-icons/fa';
import { SiJavascript, SiBootstrap, SiMysql, SiExpress, SiMongodb, SiNetlify } from 'react-icons/si';
import './Skills.css';

const skillItems = [
  { name: 'HTML', icon: FaHtml5 },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Bootstrap', icon: SiBootstrap },
  { name: 'MySQL', icon: SiMysql },
  { name: 'PHP', icon: FaPhp },
  { name: 'React', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'GitHub', icon: FaGithub },
  { name: 'Netlify', icon: SiNetlify }
];

export default function Skills() {
  return (
    <section id="skills" className="container skills-section">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-grid">
        {skillItems.map(({ name, icon: Icon }) => (
          <article key={name} className="skill-card glass-panel animate-fade-in">
            <div className="skill-icon-wrapper">
              <Icon size={34} className="skill-icon" />
            </div>
            <p className="skill-name">{name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
