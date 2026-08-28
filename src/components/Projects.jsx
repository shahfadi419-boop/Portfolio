import React from 'react';
import { cvData } from '../data/cvData';

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">A selection of software and AI projects I have worked on.</p>
      </div>
      <div className="project-grid">
        {cvData.projects.map((project, index) => (
          <article key={project.id} className="project-card">
            <span className="project-number">0{index + 1}</span>
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p className="project-role">{project.role}</p>
            <p>{project.description}</p>
            <div className="project-tech">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
