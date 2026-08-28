import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="site-footer"
      style={{
        borderTop: '1px solid var(--border-glass)',
        padding: '22px 0 24px 0',
        background: 'var(--bg-card)',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div
        className="section-container"
        style={{
          paddingTop: 0,
          paddingBottom: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(79, 70, 229, 0.1)',
              border: '1px solid rgba(79, 70, 229, 0.25)',
              borderRadius: '8px',
              padding: '8px 12px',
              color: 'var(--primary-blue)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(79, 70, 229, 0.15)'
            }}
          >
            Back to top
          </button>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-glass)',
            paddingTop: '20px',
            textAlign: 'center',
            color: 'var(--text-dim)',
            fontSize: '0.86rem',
            fontWeight: 500
          }}
        >
          © {new Date().getFullYear()} All rights reserved. Software & AI Engineering.
        </div>
      </div>
    </footer>
  );
}
