import React from 'react';

export const HealthDataUniverse: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      {/* Large soft radial energy fields */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-radial from-sky-100/40 to-transparent animate-glow-pulse" style={{background: 'radial-gradient(circle, rgba(14,165,233,0.07) 0%, transparent 70%)'}} />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full" style={{background: 'radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 70%)', animation: 'glow-pulse 4s ease-in-out infinite 1.5s'}} />
      <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] rounded-full" style={{background: 'radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)', animation: 'glow-pulse 5s ease-in-out infinite 0.8s'}} />

      {/* SVG layer: ECG lines + molecular nodes + neural network + DNA curves */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* ECG / heartbeat waveform across top */}
        <path
          d="M-50,80 L100,80 L120,80 L135,40 L150,120 L165,30 L180,80 L220,80 L240,80 L260,80 L280,80 L300,65 L320,80 L400,80 L450,80 L470,80 L490,50 L505,110 L520,45 L535,80 L600,80 L700,80 L800,80"
          stroke="rgba(14,165,233,0.12)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"
          className="ecg-line"
        />
        {/* Secondary ECG lower */}
        <path
          d="M200,320 L350,320 L370,320 L385,290 L400,350 L415,278 L430,320 L500,320 L600,320 L700,320"
          stroke="rgba(13,148,136,0.09)" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"
          style={{strokeDasharray:800, strokeDashoffset:800, animation:'ecg-draw 5s ease-out 2s infinite'}}
        />
        {/* DNA double helix left */}
        <path d="M30,150 Q60,200 30,250 Q0,300 30,350 Q60,400 30,450 Q0,500 30,550" stroke="rgba(14,165,233,0.08)" strokeWidth="1.5" fill="none"/>
        <path d="M50,150 Q20,200 50,250 Q80,300 50,350 Q20,400 50,450 Q80,500 50,550" stroke="rgba(13,148,136,0.07)" strokeWidth="1.5" fill="none"/>
        {/* Connecting lines of DNA */}
        {[160,200,240,280,320,360,400,440,480].map((y, i) => (
          <line key={i} x1="30" y1={y} x2="50" y2={y} stroke="rgba(14,165,233,0.07)" strokeWidth="1"/>
        ))}
        {/* Neural network nodes top-right */}
        <circle cx="85%" cy="15%" r="3" fill="rgba(14,165,233,0.15)"/>
        <circle cx="80%" cy="25%" r="2" fill="rgba(13,148,136,0.12)"/>
        <circle cx="90%" cy="30%" r="2.5" fill="rgba(99,102,241,0.10)"/>
        <circle cx="75%" cy="18%" r="2" fill="rgba(14,165,233,0.10)"/>
        <circle cx="88%" cy="40%" r="1.5" fill="rgba(13,148,136,0.10)"/>
        {/* Neural network connections */}
        <line x1="85%" y1="15%" x2="80%" y2="25%" stroke="rgba(14,165,233,0.08)" strokeWidth="0.8"/>
        <line x1="80%" y1="25%" x2="90%" y2="30%" stroke="rgba(13,148,136,0.07)" strokeWidth="0.8"/>
        <line x1="85%" y1="15%" x2="75%" y2="18%" stroke="rgba(14,165,233,0.07)" strokeWidth="0.8"/>
        <line x1="90%" y1="30%" x2="88%" y2="40%" stroke="rgba(99,102,241,0.07)" strokeWidth="0.8"/>
        {/* More neural nodes bottom-left */}
        <circle cx="10%" cy="70%" r="2.5" fill="rgba(14,165,233,0.10)"/>
        <circle cx="15%" cy="80%" r="2" fill="rgba(13,148,136,0.09)"/>
        <circle cx="5%" cy="85%" r="1.5" fill="rgba(14,165,233,0.08)"/>
        <line x1="10%" y1="70%" x2="15%" y2="80%" stroke="rgba(14,165,233,0.07)" strokeWidth="0.8"/>
        <line x1="15%" y1="80%" x2="5%" y2="85%" stroke="rgba(13,148,136,0.06)" strokeWidth="0.8"/>
        {/* Subtle medical grid (very faint) */}
        <defs>
          <pattern id="medgrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.04)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#medgrid)"/>
        {/* Abstract biometric rings center-right */}
        <circle cx="75%" cy="60%" r="60" fill="none" stroke="rgba(14,165,233,0.06)" strokeWidth="1" strokeDasharray="8 4"/>
        <circle cx="75%" cy="60%" r="45" fill="none" stroke="rgba(13,148,136,0.05)" strokeWidth="0.8"/>
        <circle cx="75%" cy="60%" r="30" fill="none" stroke="rgba(99,102,241,0.04)" strokeWidth="0.8" strokeDasharray="4 6"/>
        {/* Floating data points */}
        {[
          {x:'20%',y:'45%',r:1.5,c:'rgba(14,165,233,0.15)'},
          {x:'45%',y:'15%',r:2,c:'rgba(13,148,136,0.12)'},
          {x:'60%',y:'75%',r:1,c:'rgba(14,165,233,0.10)'},
          {x:'35%',y:'60%',r:1.5,c:'rgba(99,102,241,0.10)'},
          {x:'70%',y:'45%',r:1,c:'rgba(13,148,136,0.10)'},
          {x:'25%',y:'30%',r:2,c:'rgba(14,165,233,0.08)'},
          {x:'55%',y:'88%',r:1,c:'rgba(13,148,136,0.08)'},
          {x:'40%',y:'38%',r:1.5,c:'rgba(14,165,233,0.08)'},
        ].map((dot,i) => (
          <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill={dot.c}
            style={{animation: `float-slow ${6+i*0.7}s ease-in-out infinite ${i*0.4}s`}}/>
        ))}
        {/* Molecular connection lines scattered */}
        <line x1="20%" y1="45%" x2="25%" y2="30%" stroke="rgba(14,165,233,0.05)" strokeWidth="0.8"/>
        <line x1="45%" y1="15%" x2="40%" y2="38%" stroke="rgba(13,148,136,0.05)" strokeWidth="0.8"/>
        <line x1="60%" y1="75%" x2="55%" y2="88%" stroke="rgba(14,165,233,0.04)" strokeWidth="0.8"/>
      </svg>

      {/* Floating decorative particles (CSS-only) */}
      {[...Array(6)].map((_,i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${4 + i * 2}px`,
            height: `${4 + i * 2}px`,
            top: `${10 + i * 14}%`,
            left: `${5 + i * 15}%`,
            background: i % 2 === 0
              ? `rgba(14,165,233,${0.06 + i * 0.01})`
              : `rgba(13,148,136,${0.05 + i * 0.01})`,
            animation: `float-slow ${7 + i}s ease-in-out infinite ${i * 1.2}s`,
          }}
        />
      ))}
    </div>
  );
};
