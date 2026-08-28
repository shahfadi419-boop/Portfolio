import React from 'react';
import { cvData } from '../data/cvData';

export default function Skills() {
  const groups = [
    ['AI & Backend', 'Building intelligent services and APIs.', cvData.skills.aiBackend],
    ['Frontend', 'Creating clean and responsive interfaces.', cvData.skills.frontend],
    ['Systems', 'Designing maintainable software foundations.', cvData.skills.coreEngineering]
  ];

  return (
    <section id="skills" className="section-container">
      <div className="section-header">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Tools I use to build practical software.</p>
      </div>
      <div className="skills-simple-grid">
        {groups.map(([title, description, skills], index) => (
          <div key={title} className="skill-group">
            <span className="skill-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="skill-items">{skills.map((skill) => <span key={skill.name}>{skill.name}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
