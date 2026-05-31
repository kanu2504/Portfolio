import React, { useState } from 'react';
import profileImage from '../assets/kanishka.jpeg';
import './About.css';

export default function About() {
  const [activeTab, setActiveTab] = useState('bio');

  const education = [
    {
      date: 'Present',
      title: 'MCA Student',
      subtitle: 'Pursuing Masters in Computer Applications',
      desc: 'Currently studying and focusing on web development technologies.'
    }
  ];

  return (
    <section id="about" className="container">
      <h2 className="section-title">About Me</h2>

      <div className="about-container glass-panel">
        <div className="about-image">
          <img src={profileImage} alt="Kanishka Jangid" className="about-profile-img" />
        </div>

        <div className="about-content">
          <p className="about-bio">
            I am an MCA student interested in Web Development. I enjoy learning new technologies and building real-world projects.
          </p>

          <h3 className="about-subtitle">Education</h3>
          <div className="timeline">
            {education.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-title">{item.title}</div>
                <div className="timeline-subtitle">{item.subtitle}</div>
                <div className="timeline-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
