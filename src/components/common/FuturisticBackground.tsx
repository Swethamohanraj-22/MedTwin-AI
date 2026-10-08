import React, { useEffect, useRef } from 'react';

/**
 * FuturisticBackground — Deep purple/blue/cyan futuristic healthcare environment.
 * Fixed behind all content. Inspired by premium medical AI lab aesthetic.
 * All elements are purely decorative (aria-hidden, pointer-events-none).
 */
export const FuturisticBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animate floating particles on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      r: number; opacity: number; color: string;
    }[] = [];

    const colors = [
      'rgba(139,92,246,', // violet
      'rgba(56,189,248,', // sky
      'rgba(45,212,191,', // teal
      'rgba(99,102,241,', // indigo
      'rgba(168,85,247,', // purple
    ];

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particles and connections
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();

        // Connect nearby particles with faint lines
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${0.07 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* ── Layer 1: Deep space base gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #050714 0%, #0a0a2e 20%, #0d1040 35%, #0a1628 55%, #07101e 75%, #050714 100%)',
        }}
      />

      {/* ── Layer 2: Large ambient orbs ── */}
      {/* Top-left purple glow */}
      <div
        className="absolute"
        style={{
          top: '-15%', left: '-10%',
          width: '55vw', height: '55vw',
          background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(99,102,241,0.10) 40%, transparent 70%)',
          borderRadius: '50%',
          animation: 'bg-orb-breathe 8s ease-in-out infinite',
        }}
      />
      {/* Bottom-right cyan glow */}
      <div
        className="absolute"
        style={{
          bottom: '-20%', right: '-15%',
          width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(45,212,191,0.08) 40%, transparent 70%)',
          borderRadius: '50%',
          animation: 'bg-orb-breathe 10s ease-in-out infinite 3s',
        }}
      />
      {/* Center warm purple */}
      <div
        className="absolute"
        style={{
          top: '30%', left: '35%',
          width: '40vw', height: '40vw',
          background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 65%)',
          borderRadius: '50%',
          animation: 'bg-orb-breathe 12s ease-in-out infinite 1.5s',
        }}
      />
      {/* Top-right blue accent */}
      <div
        className="absolute"
        style={{
          top: '-5%', right: '10%',
          width: '35vw', height: '35vw',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 65%)',
          borderRadius: '50%',
          animation: 'bg-orb-breathe 9s ease-in-out infinite 4s',
        }}
      />

      {/* ── Layer 3: SVG — DNA helix + grid + molecular nodes ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Subtle grid pattern */}
          <pattern id="bg-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="0.5" />
          </pattern>
          {/* DNA glow filter */}
          <filter id="dna-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          {/* Soft glow filter */}
          <filter id="orb-glow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <linearGradient id="dna-grad-1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="30%" stopColor="#8b5cf6" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dna-grad-2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.6" />
            <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
            <stop offset="100%" stopColor="rgba(139,92,246,0)" />
          </linearGradient>
        </defs>

        {/* Subtle grid layer */}
        <rect width="100%" height="100%" fill="url(#bg-grid)" />

        {/* Light rays from top-left */}
        <polygon points="0,0 300,0 0,800" fill="url(#ray-grad)" opacity="0.08" />
        <polygon points="0,0 180,0 0,500" fill="rgba(56,189,248,0.05)" />

        {/* ── DNA Double Helix — LEFT SIDE ── */}
        {/* Strand 1 — violet/purple */}
        <path
          d="M 80,50 Q 130,150 80,250 Q 30,350 80,450 Q 130,550 80,650 Q 30,750 80,850 Q 130,950 80,1050"
          stroke="url(#dna-grad-1)" strokeWidth="2" fill="none"
          filter="url(#dna-glow)"
          style={{ animation: 'dna-shimmer 6s ease-in-out infinite' }}
        />
        {/* Strand 2 — cyan */}
        <path
          d="M 120,50 Q 70,150 120,250 Q 170,350 120,450 Q 70,550 120,650 Q 170,750 120,850 Q 70,950 120,1050"
          stroke="url(#dna-grad-2)" strokeWidth="2" fill="none"
          filter="url(#dna-glow)"
          style={{ animation: 'dna-shimmer 6s ease-in-out infinite 1s' }}
        />
        {/* DNA rungs (connecting lines) */}
        {[100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800].map((y, i) => {
          const offset = Math.sin((i / 14) * Math.PI * 2) * 40;
          return (
            <line
              key={y}
              x1={80 + offset}
              y1={y}
              x2={120 - offset}
              y2={y}
              stroke={i % 3 === 0 ? 'rgba(139,92,246,0.45)' : 'rgba(56,189,248,0.35)'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          );
        })}
        {/* DNA node dots */}
        {[100, 200, 300, 400, 500, 600, 700, 800].map((y, i) => {
          const offset = Math.sin((i / 7) * Math.PI * 2) * 40;
          return (
            <g key={y}>
              <circle cx={80 + offset} cy={y} r="5" fill={i % 2 === 0 ? 'rgba(139,92,246,0.7)' : 'rgba(56,189,248,0.7)'} filter="url(#dna-glow)" />
              <circle cx={120 - offset} cy={y} r="5" fill={i % 2 === 0 ? 'rgba(56,189,248,0.7)' : 'rgba(139,92,246,0.7)'} filter="url(#dna-glow)" />
            </g>
          );
        })}

        {/* ── DNA Double Helix — RIGHT SIDE (mirrored, smaller) ── */}
        <path
          d="M calc(100% - 60px),100 Q calc(100% - 100px),200 calc(100% - 60px),300 Q calc(100% - 20px),400 calc(100% - 60px),500 Q calc(100% - 100px),600 calc(100% - 60px),700"
          stroke="rgba(45,212,191,0.3)" strokeWidth="1.5" fill="none"
          filter="url(#dna-glow)"
        />
        <path
          d="M calc(100% - 90px),100 Q calc(100% - 50px),200 calc(100% - 90px),300 Q calc(100% - 130px),400 calc(100% - 90px),500 Q calc(100% - 50px),600 calc(100% - 90px),700"
          stroke="rgba(168,85,247,0.25)" strokeWidth="1.5" fill="none"
          filter="url(#dna-glow)"
        />

        {/* ── Molecular network — center-right ── */}
        {/* Main molecular nodes */}
        <circle cx="72%" cy="25%" r="8" fill="rgba(56,189,248,0.5)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 3s ease-in-out infinite' }} />
        <circle cx="80%" cy="35%" r="6" fill="rgba(139,92,246,0.5)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 3s ease-in-out infinite 0.5s' }} />
        <circle cx="65%" cy="38%" r="5" fill="rgba(45,212,191,0.4)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 3s ease-in-out infinite 1s' }} />
        <circle cx="75%" cy="48%" r="7" fill="rgba(168,85,247,0.4)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 3s ease-in-out infinite 1.5s' }} />
        <circle cx="85%" cy="20%" r="4" fill="rgba(56,189,248,0.4)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 3s ease-in-out infinite 2s' }} />
        <circle cx="60%" cy="18%" r="5" fill="rgba(139,92,246,0.35)" filter="url(#orb-glow)" style={{ animation: 'mol-pulse 4s ease-in-out infinite 0.8s' }} />
        {/* Molecular connections */}
        <line x1="72%" y1="25%" x2="80%" y2="35%" stroke="rgba(56,189,248,0.25)" strokeWidth="1" />
        <line x1="80%" y1="35%" x2="65%" y2="38%" stroke="rgba(139,92,246,0.20)" strokeWidth="1" />
        <line x1="65%" y1="38%" x2="75%" y2="48%" stroke="rgba(45,212,191,0.20)" strokeWidth="1" />
        <line x1="72%" y1="25%" x2="85%" y2="20%" stroke="rgba(56,189,248,0.20)" strokeWidth="1" />
        <line x1="72%" y1="25%" x2="60%" y2="18%" stroke="rgba(139,92,246,0.18)" strokeWidth="1" />
        <line x1="85%" y1="20%" x2="80%" y2="35%" stroke="rgba(56,189,248,0.15)" strokeWidth="1" />

        {/* ── Small floating data rings ── */}
        <circle cx="30%" cy="75%" r="45" fill="none" stroke="rgba(139,92,246,0.12)" strokeWidth="1" strokeDasharray="8 5" style={{ animation: 'ring-rotate 25s linear infinite' }} />
        <circle cx="30%" cy="75%" r="30" fill="none" stroke="rgba(56,189,248,0.10)" strokeWidth="0.8" />
        <circle cx="30%" cy="75%" r="15" fill="rgba(139,92,246,0.08)" />

        <circle cx="55%" cy="85%" r="35" fill="none" stroke="rgba(45,212,191,0.10)" strokeWidth="1" strokeDasharray="5 8" style={{ animation: 'ring-rotate 30s linear infinite reverse' }} />
        <circle cx="55%" cy="85%" r="20" fill="none" stroke="rgba(139,92,246,0.08)" strokeWidth="0.8" />

        {/* ── Holographic horizontal scan lines (subtle) ── */}
        {[15, 30, 45, 60, 75, 90].map((pct) => (
          <line
            key={pct}
            x1="0" y1={`${pct}%`}
            x2="100%" y2={`${pct}%`}
            stroke="rgba(56,189,248,0.025)"
            strokeWidth="0.5"
          />
        ))}

        {/* ── ECG waveform bottom ── */}
        <path
          d="M 0,95% L 8%,95% L 10%,90% L 12%,98% L 14%,85% L 16%,95% L 35%,95% L 37%,92% L 39%,97% L 41%,88% L 43%,95% L 70%,95%"
          stroke="rgba(56,189,248,0.20)" strokeWidth="1.2" fill="none" strokeLinecap="round"
          style={{ strokeDasharray: 2000, strokeDashoffset: 2000, animation: 'ecg-draw 6s ease-out infinite 1s' }}
        />

        {/* ── Small neural network bottom-left ── */}
        <circle cx="15%" cy="82%" r="3" fill="rgba(56,189,248,0.30)" />
        <circle cx="22%" cy="88%" r="3" fill="rgba(139,92,246,0.30)" />
        <circle cx="10%" cy="90%" r="2.5" fill="rgba(45,212,191,0.25)" />
        <circle cx="18%" cy="94%" r="2" fill="rgba(56,189,248,0.20)" />
        <line x1="15%" y1="82%" x2="22%" y2="88%" stroke="rgba(56,189,248,0.15)" strokeWidth="0.8" />
        <line x1="22%" y1="88%" x2="10%" y2="90%" stroke="rgba(139,92,246,0.12)" strokeWidth="0.8" />
        <line x1="10%" y1="90%" x2="18%" y2="94%" stroke="rgba(56,189,248,0.12)" strokeWidth="0.8" />
        <line x1="22%" y1="88%" x2="18%" y2="94%" stroke="rgba(45,212,191,0.10)" strokeWidth="0.8" />

        {/* Reflective floor gradient — bottom third */}
        <defs>
          <linearGradient id="floor-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(99,102,241,0)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.08)" />
          </linearGradient>
        </defs>
        <rect x="0" y="68%" width="100%" height="32%" fill="url(#floor-grad)" />
        {/* Floor reflection lines */}
        {[-40,-20,0,20,40].map((offset, i) => (
          <line key={i}
            x1={`${50 + offset}%`} y1="100%"
            x2={`${50 + offset * 0.3}%`} y2="68%"
            stroke="rgba(139,92,246,0.05)" strokeWidth="0.5"
          />
        ))}
      </svg>

      {/* ── Layer 4: Canvas (animated particles + neural connections) ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6 }}
      />

      {/* ── Layer 5: Floating glowing blobs (CSS animated) ── */}
      <div
        className="absolute rounded-full"
        style={{
          width: 280, height: 280,
          top: '12%', left: '8%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)',
          animation: 'float-slow 10s ease-in-out infinite',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 200, height: 200,
          top: '55%', left: '45%',
          background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)',
          animation: 'float-slow 13s ease-in-out infinite 2s',
          filter: 'blur(50px)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 160, height: 160,
          bottom: '10%', left: '25%',
          background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)',
          animation: 'float-medium 8s ease-in-out infinite 4s',
          filter: 'blur(35px)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 220, height: 220,
          top: '40%', right: '5%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)',
          animation: 'float-slow 11s ease-in-out infinite 6s',
          filter: 'blur(45px)',
        }}
      />

      {/* ── Layer 6: Subtle vignette to keep center readable ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 65% at 55% 45%, transparent 40%, rgba(5,7,20,0.35) 100%)',
        }}
      />
    </div>
  );
};
