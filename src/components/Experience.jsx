import React from 'react';
import { cvData } from '../data/cvData';

export default function Experience() {
  return (
    <section id="experience" className="section-container">
      <div className="section-header">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Professional roles and responsibilities.</p>
      </div>
      <div className="experience-list">
        {cvData.experience.map((experience, index) => (
          <article key={`${experience.company}-${experience.role}`} className="experience-item">
            <span className="experience-number">0{index + 1}</span>
            <div>
              <h3>{experience.role}</h3>
              <p className="project-role">{experience.company} · {experience.location}</p>
            </div>
            <p className="experience-period">{experience.period}</p>
            <p>{experience.description}</p>
            <ul>{experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
