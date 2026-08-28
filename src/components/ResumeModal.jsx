import React from 'react';
import { cvData } from '../data/cvData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(16px)'
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '880px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          borderColor: 'var(--primary-blue)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Action Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-glass)'
          }}
        >
          <strong>Curriculum Vitae</strong>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => window.print()}
              className="btn-secondary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-glass)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                color: 'var(--text-main)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              Close
            </button>
          </div>
        </div>

        {/* Printable Resume Document Sheet */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-glass)',
            borderRadius: '12px',
            padding: '32px'
          }}
        >
          {/* Header section */}
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: '2.1rem', color: 'var(--text-main)', marginBottom: '4px', letterSpacing: '-0.5px' }}>
              {cvData.personal.name}
            </h1>
            <p style={{ color: 'var(--primary-blue)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '12px' }}>
              {cvData.personal.tagline}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                color: 'var(--text-muted)',
                fontSize: '0.9rem'
              }}
            >
              <span>{cvData.personal.location}</span>
              <span>{cvData.personal.phone}</span>
              <span>{cvData.personal.email}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '1.02rem',
                color: 'var(--primary-blue)',
                borderBottom: '1px solid var(--border-glass)',
                paddingBottom: '6px',
                marginBottom: '10px'
              }}
            >
              PROFESSIONAL SUMMARY
            </h3>
            <p style={{ color: 'var(--text-main)', lineHeight: 1.6, fontSize: '0.92rem' }}>
              {cvData.personal.bio}
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '1.02rem',
                color: 'var(--primary-blue)',
                borderBottom: '1px solid var(--border-glass)',
                paddingBottom: '6px',
                marginBottom: '14px'
              }}
            >
              WORK EXPERIENCE
            </h3>
            {cvData.experience.map((experience) => (
              <div key={`${experience.company}-${experience.role}`} style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '0.98rem', color: 'var(--text-main)', marginBottom: '3px' }}>
                  {experience.role}
                </h4>
                <p style={{ color: 'var(--primary-blue)', fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>
                  {experience.company} · {experience.location} · {experience.period}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '6px' }}>
                  {experience.description}
                </p>
                <ul style={{ paddingLeft: '18px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Projects */}
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                fontSize: '1.02rem',
                color: 'var(--primary-blue)',
                borderBottom: '1px solid var(--border-glass)',
                paddingBottom: '6px',
                marginBottom: '14px'
              }}
            >
              PROJECT EXPERIENCE
            </h3>
            {cvData.projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '0.98rem', color: 'var(--text-main)' }}>
                    {proj.title} {proj.role && <span style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>({proj.role})</span>}
                  </h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {proj.tags.slice(0, 5).join(' · ')}
                  </span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.55, marginBottom: '6px' }}>
                  {proj.description}
                </p>
                {proj.contributions && (
                  <ul style={{ paddingLeft: '18px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    {proj.contributions.map((c, i) => (
                      <li key={i} style={{ marginBottom: '2px' }}>{c}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Education & Objectives */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            <div>
              <h3
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--primary-blue)',
                  borderBottom: '1px solid var(--border-glass)',
                  paddingBottom: '6px',
                  marginBottom: '10px'
                }}
              >
                EDUCATION
              </h3>
              {cvData.education.map((edu, idx) => (
                <div key={idx}>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    {edu.institution} ({edu.period})
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--primary-blue)',
                  borderBottom: '1px solid var(--border-glass)',
                  paddingBottom: '6px',
                  marginBottom: '10px'
                }}
              >
                CAREER OBJECTIVE
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.55 }}>
                {cvData.personal.objective}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
