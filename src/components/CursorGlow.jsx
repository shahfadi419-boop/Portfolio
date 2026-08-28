import React, { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 99,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: cursorPos.y - 250,
          left: cursorPos.x - 250,
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.12) 0%, rgba(127, 0, 255, 0.06) 45%, transparent 70%)',
          transition: 'transform 0.1s ease-out, top 0.05s ease-out, left 0.05s ease-out',
          mixBlendMode: 'screen',
          filter: 'blur(30px)'
        }}
      />
    </div>
  );
}
