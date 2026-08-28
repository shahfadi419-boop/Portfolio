import React from 'react';
import { cvData } from '../data/cvData';

export default function About() {
  const points = [
    ['Clear Thinking', 'I turn complex requirements into simple and useful software.'],
    ['Reliable Delivery', 'I build clean APIs, well-structured systems, and maintainable code.'],
    ['Real Impact', 'I enjoy using AI where it saves time and improves everyday work.']
  ];

  return (
    <section id="about" className="section-container about-simple">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">I am a Software Engineer focused on practical AI and backend solutions.</p>
      </div>
      <p className="about-bio">{cvData.personal.bio}</p>
      <div className="about-points">
        {points.map(([title, text], index) => (
          <article key={title}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
