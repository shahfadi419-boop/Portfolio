import React, { useEffect, useState } from 'react';
import { cvData } from '../data/cvData';

export default function Hero() {
  const titles = ['Software Engineer & AI Developer', 'FastAPI & LangGraph Developer', 'RAG Pipeline Developer'];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setTitleIndex((index) => (index + 1) % titles.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" style={{ minHeight: '82vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
      <div className="section-container" style={{ width: '100%' }}>
        <div className="hero-layout landing-layout">
          <div className="landing-copy">
            <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', marginBottom: '16px' }}>Fawad Ul Hassan Shah</h1>
            <p style={{ color: 'var(--primary-blue)', fontSize: '1.15rem', fontWeight: 700, marginBottom: '20px' }}>
              {titles[titleIndex]}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.75, maxWidth: '60ch', marginBottom: '28px' }}>
              {cvData.personal.bio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '24px' }}>
              <a href="#projects" className="btn-primary">Explore Projects</a>
              <a href="#contact" className="btn-secondary">Contact Me</a>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.92rem' }}>
              {cvData.personal.location} · {cvData.personal.phone} · {cvData.personal.email}
            </p>
          </div>
          <div className="hero-photo landing-photo">
            <img src={cvData.personal.avatarUrl} alt="Syed Fawad Ul Hassan Shah" />
          </div>
        </div>
      </div>
    </section>
  );
}
