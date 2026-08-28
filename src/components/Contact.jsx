import React from 'react';
import { cvData } from '../data/cvData';

export default function Contact() {
  const contacts = [
    {
      title: 'Email',
      description: 'Send me a mail for work, roles, or collaboration.',
      value: cvData.personal.email,
      href: `mailto:${cvData.personal.email}`,
      action: 'Write a mail'
    },
    {
      title: 'Contact',
      description: 'Reach me by phone for a direct conversation.',
      value: cvData.personal.phone,
      href: `tel:${cvData.personal.phone}`,
      action: 'Call contact'
    },
    {
      title: 'Location',
      description: 'Based in Pakistan and available for remote work.',
      value: cvData.personal.location,
      href: null,
      action: 'Open to remote'
    }
  ];

  return (
    <section id="contact" className="section-container">
      <div className="section-header">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">Feel free to contact me for work or collaboration.</p>
      </div>
      <div className="skills-simple-grid">
        {contacts.map((item, index) => (
          <article key={item.title} className="skill-group contact-card">
            <span className="skill-number">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.href ? (
              <a className="contact-value" href={item.href}>{item.value}</a>
            ) : (
              <p className="contact-value contact-value-text">{item.value}</p>
            )}
            <div className="skill-items">
              <span>{item.action}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
