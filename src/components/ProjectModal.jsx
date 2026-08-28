import React from 'react';
import { Icon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(12px)'
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          borderColor: 'var(--primary-blue)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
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
          <Icon name="X" size={18} />
        </button>

        {/* Project Image Banner */}
        <div
          style={{
            width: '100%',
            height: '260px',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '24px'
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Title & Role */}
        <div style={{ marginBottom: '16px' }}>
          <div className="glass-pill" style={{ marginBottom: '10px' }}>
            <Icon name="Sparkles" size={14} />
            <span>{project.category}</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '6px' }}>
            {project.title}
          </h2>
          {project.role && (
            <p style={{ color: 'var(--primary-blue)', fontWeight: 600, fontSize: '1.05rem', marginBottom: '8px' }}>
              Role: {project.role}
            </p>
          )}
          <p style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.6 }}>
            {project.tagline}
          </p>
        </div>

        {/* Overview Description */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ color: 'var(--text-main)', fontSize: '1.05rem', marginBottom: '8px' }}>
            Overview:
          </h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.65 }}>
            {project.description}
          </p>
        </div>

        {/* Detailed Key Contributions */}
        {project.contributions && (
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ color: 'var(--text-main)', fontSize: '1.05rem', marginBottom: '12px' }}>
              Key Contributions & Architecture:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {project.contributions.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ color: 'var(--primary-blue)', marginTop: '3px' }}>
                    <Icon name="Check" size={16} />
                  </div>
                  <span style={{ color: 'var(--text-main)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Impact Metric */}
        {project.metrics && (
          <div
            style={{
              padding: '14px 18px',
              background: 'rgba(79, 70, 229, 0.08)',
              border: '1px solid rgba(79, 70, 229, 0.2)',
              borderRadius: '10px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: 'var(--primary-blue)',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}
          >
            <Icon name="Sparkles" size={18} />
            <span>Impact: {project.metrics}</span>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '10px', fontSize: '0.95rem' }}>
            Tech Stack:
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.tags.map((t, idx) => (
              <span
                key={idx}
                style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '6px',
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  color: 'var(--text-main)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
