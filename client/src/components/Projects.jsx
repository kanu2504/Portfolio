import React from 'react';
import { Github } from './SocialIcons';
import proseParadiseImg from '../assets/prose-paradise.png';
import bhumiParidhanImg from '../assets/bhumi-paridhan.png';
import evaraAtelierImg from '../assets/evara-atelier.png';
import portfolioImg from '../assets/portfolio.png';
import placeholderImg from '../assets/placeholder.svg';
import './Projects.css';

const ExternalLink = ({ size = 16, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Projects() {
  const projects = [
    {
      title: 'Evara Atelier Home Decor Website',
      desc: 'A modern e-commerce style website showcasing handcrafted home decor products with gallery and contact features.',
      tags: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP'],
      demoLink: '#',
      codeLink: '#',
      image: evaraAtelierImg
    },
    {
      title: 'Prose Paradise Book Store Website',
      desc: 'A modern e-commerce website for browsing, exploring, and purchasing books online with an intuitive and user-friendly experience.',
      tags: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP', 'React', 'UI'],
      demoLink: '#',
      codeLink: '#',
      image: proseParadiseImg
    },
    {
      title: 'BhumiParidhan Clothing Store Website',
      desc: 'A modern e-commerce fashion website showcasing trendy clothing collections with seamless shopping, product catalog, and customer-friendly features.',
      tags: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP', 'React', 'UI'],
      demoLink: '#',
      codeLink: '#',
      image: bhumiParidhanImg
    },
    {
      title: 'Personal Portfolio Website',
      desc: 'This portfolio website built with React and Express to display projects, skills, and contact form integration with MongoDB.',
      tags: ['React', 'Node.js', 'MongoDB'],
      demoLink: '#',
      codeLink: '#',
      image: portfolioImg
    }
  ];

  return (
    <section id="projects" className="container">
      <h2 className="section-title">Projects</h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass-panel">
            <div className="project-image-box">
              <img
                src={project.image || placeholderImg}
                alt={project.title}
                className="project-image"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = placeholderImg;
                }}
              />
            </div>
            
            <div className="project-info">
              <div className="project-tags">
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="project-tag">{tag}</span>
                ))}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              
              <div className="project-links">
                <a href={project.codeLink} className="project-link secondary">
                  <Github size={16} /> Code
                </a>
                <a href={project.demoLink} className="project-link primary">
                  <ExternalLink size={16} /> Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
