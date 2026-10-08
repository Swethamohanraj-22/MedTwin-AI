import React, { useState, useEffect } from 'react';
import {
  Activity,
  Droplets,
  Pill,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronRight,
  Brain,
  Zap,
  ShieldCheck,
  Target,
  CheckCircle2,
  Circle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';
import type { ActiveNavPage } from '../../types';

interface Props {
  onNavigate: (page: ActiveNavPage) => void;
}

// Animated SVG ring component — all rings use teal palette
const HealthRing: React.FC<{ pct: number; color: string; size?: number; strokeWidth?: number; label: string; value: string; sub?: string }> = ({
  pct, color, size = 100, strokeWidth = 8, label, value, sub
}) => {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F3F4F6" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
        />
        <text x={size / 2} y={size / 2 - 4} textAnchor="middle" dominantBaseline="middle" fill="#1F2937" className="font-black" style={{ fontSize: size * 0.22, fontWeight: 800, fontFamily: 'inherit' }}>{value}</text>
        {sub && <text x={size / 2} y={size / 2 + size * 0.16} textAnchor="middle" dominantBaseline="middle" fill="#9CA3AF" style={{ fontSize: size * 0.10, fontFamily: 'inherit' }}>{sub}</text>}
      </svg>
      <span className="text-[11px] font-semibold text-[#6B7280] text-center">{label}</span>
    </div>
  );
};

const WhatChangedItem: React.FC<{ label: string; change: string; direction: 'up' | 'down' | 'stable'; detail: string; explanation: string }> = ({
  label, change, direction, detail, explanation
}) => {
  const [showWhy, setShowWhy] = useState(false);
  const colors = {
    up: 'text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]',
    down: 'text-[#9F1239] bg-[#FFF1F2] border-[#FECDD3]',
    stable: 'text-[#6B7280] bg-[#F9FAFB] border-[#E5E7EB]',
  };
  const icons = {
    up: <TrendingUp className="w-3.5 h-3.5" />,
    down: <TrendingDown className="w-3.5 h-3.5" />,
    stable: <Minus className="w-3.5 h-3.5" />,
  };
  return (
    <div
      className="bg-white rounded-2xl border border-[#E5E7EB] p-4 space-y-2 hover:border-[#99F6E4] transition-all duration-200"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[#1F2937]">{label}</span>
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border ${colors[direction]}`}>
          {icons[direction]}{change}
        </span>
      </div>
      <p className="text-[11px] text-[#6B7280]">{detail}</p>
      {showWhy && (
        <div className="mt-2 p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[11px] text-[#0F766E] leading-relaxed">
          <span className="font-bold block mb-1">Why this changed:</span>
          {explanation}
        </div>
      )}
      <button
        onClick={() => setShowWhy(v => !v)}
        className="text-[11px] text-[#0EA5A4] font-semibold hover:underline cursor-pointer"
      >
        {showWhy ? 'Hide' : 'Why?'}
      </button>
    </div>
  );
};

export const HealthTwinPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const {
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayMedicinesTaken,
    todayMedicinesTotal,
    todayMealsCompleted,
    todayMealsTotal,
    reminders,
    nextAppointment,
  } = useHealthData();

  const [displayScore, setDisplayScore] = useState(0);
  const [missionTasks, setMissionTasks] = useState([
    { id: 1, label: 'Drink 500ml water', done: false },
    { id: 2, label: 'Take scheduled medications', done: false },
    { id: 3, label: 'Complete a meal routine', done: false },
    { id: 4, label: 'Log a health activity', done: false },
  ]);

  // Compute a wellness score from real data
  const hydrationPct = todayWaterGoalMl > 0 ? Math.min(100, Math.round((todayWaterTotalMl / todayWaterGoalMl) * 100)) : 0;
  const medPct = todayMedicinesTotal > 0 ? Math.round((todayMedicinesTaken / todayMedicinesTotal) * 100) : 100;
  const mealPct = todayMealsTotal > 0 ? Math.round((todayMealsCompleted / todayMealsTotal) * 100) : 0;
  const completedReminders = reminders.filter(r => r.status === 'Completed').length;
  const reminderPct = reminders.length > 0 ? Math.round((completedReminders / reminders.length) * 100) : 0;
  const healthScore = Math.round((hydrationPct * 0.25) + (medPct * 0.35) + (mealPct * 0.20) + (reminderPct * 0.20));

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(healthScore / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= healthScore) { setDisplayScore(healthScore); clearInterval(timer); }
      else setDisplayScore(start);
    }, 25);
    return () => clearInterval(timer);
  }, [healthScore]);

  const missionCompleted = missionTasks.filter(t => t.done).length;
  const missionPct = Math.round((missionCompleted / missionTasks.length) * 100);
  const missionCirc = 2 * Math.PI * 44;
  const missionOffset = missionCirc - (missionPct / 100) * missionCirc;

  const firstName = user?.fullName?.split(' ')[0] || 'there';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-6 pb-8 animate-fade-in">
      {/* Hero greeting */}
      <div
        className="relative rounded-2xl p-7 text-white overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0EA5A4 0%, #0D9488 100%)',
          boxShadow: '0 8px 24px rgba(14,165,164,0.25), 0 4px 8px rgba(14,165,164,0.15)',
        }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-40%] right-[-5%] w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 70%)' }} />
          <div className="absolute bottom-[-30%] left-[-5%] w-60 h-60 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)' }} />
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 L120,60 L138,30 L152,90 L165,20 L180,60 L350,60 L400,60" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5" fill="none" style={{ strokeDasharray: 600, strokeDashoffset: 600, animation: 'ecg-draw 3s ease-out infinite' }} />
            <circle cx="90%" cy="30%" r="60" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="6 4" />
            <circle cx="90%" cy="30%" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
          </svg>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-[11px] font-bold text-white/80 uppercase tracking-widest">Living Health Twin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black mb-2">{greeting}, {firstName}!</h1>
          <p className="text-white/75 text-sm mb-4">Here's what your Health Twin noticed today.</p>
          {nextAppointment && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs text-white">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              Next visit: {nextAppointment.doctorName} on {nextAppointment.date}
            </div>
          )}
        </div>
      </div>

      {/* Health Score + Rings */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#0EA5A4]" />
              Your Health Twin
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Computed from your logged data today</p>
          </div>
          <div className="px-3 py-1.5 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-xs font-bold text-[#0F766E]">
            Live Score
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10">
          {/* Big health score */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 128 128" className="w-32 h-32 -rotate-90">
                <circle cx="64" cy="64" r="54" fill="none" stroke="#F3F4F6" strokeWidth="12" />
                <circle cx="64" cy="64" r="54" fill="none" stroke="url(#scoreGrad)" strokeWidth="12"
                  strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 54}`}
                  strokeDashoffset={`${2 * Math.PI * 54 - (displayScore / 100) * 2 * Math.PI * 54}`}
                  style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }} />
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0EA5A4" />
                    <stop offset="100%" stopColor="#0D9488" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-[#1F2937]">{displayScore}</span>
                <span className="text-[10px] text-[#9CA3AF] font-medium">/ 100</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-[#1F2937]">Health Score</div>
              <div className="text-[11px] text-[#15803D] font-semibold flex items-center justify-center gap-0.5">
                <TrendingUp className="w-3 h-3" /> Based on today's logs
              </div>
            </div>
          </div>
          {/* Individual rings — all teal palette */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <HealthRing pct={hydrationPct} color="#0EA5A4" size={88} strokeWidth={7} label="Hydration" value={`${hydrationPct}%`} sub="of goal" />
            <HealthRing pct={medPct} color="#0D9488" size={88} strokeWidth={7} label="Medication" value={`${medPct}%`} sub="taken" />
            <HealthRing pct={mealPct} color="#14B8A6" size={88} strokeWidth={7} label="Nutrition" value={`${mealPct}%`} sub="logged" />
            <HealthRing pct={reminderPct} color="#2DD4BF" size={88} strokeWidth={7} label="Reminders" value={`${reminderPct}%`} sub="done" />
          </div>
        </div>
        <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex items-center gap-2 text-[11px] text-[#9CA3AF]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0EA5A4]" />
          <span>Score is calculated from your logged app data only. Not a clinical measurement.</span>
        </div>
      </div>

      {/* What Changed Today */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-base">🔮</span>
          <h2 className="text-base font-bold text-[#1F2937]">What Changed Today?</h2>
          <span className="ml-auto px-2 py-0.5 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-[10px] font-bold">AI Engine</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <WhatChangedItem
            label="Hydration"
            change={hydrationPct >= 60 ? '↑ On track' : '↓ Below target'}
            direction={hydrationPct >= 60 ? 'up' : 'down'}
            detail={`You've logged ${todayWaterTotalMl}ml of your ${todayWaterGoalMl}ml goal`}
            explanation="Your hydration level is computed from today's logged water entries compared with your personal daily target. Consider logging more water if you're below your goal."
          />
          <WhatChangedItem
            label="Medication"
            change={medPct >= 80 ? '↑ Strong adherence' : '↓ Doses pending'}
            direction={medPct >= 80 ? 'up' : 'down'}
            detail={`${todayMedicinesTaken} of ${todayMedicinesTotal} doses marked taken`}
            explanation="Medication adherence is based on the doses you've marked as taken today vs all scheduled doses. Missing doses can impact your wellness routine consistency."
          />
          <WhatChangedItem
            label="Meal Routine"
            change={mealPct >= 50 ? '↑ Good progress' : '↓ Log meals'}
            direction={mealPct >= 50 ? 'up' : 'down'}
            detail={`${todayMealsCompleted} of ${todayMealsTotal} meals completed today`}
            explanation="Meal completion reflects how many of today's logged meals you've marked as done. Consistent meal logging supports a healthy daily routine."
          />
          <WhatChangedItem
            label="Smart Reminders"
            change={reminderPct >= 50 ? '↑ Great streak' : '→ Pending items'}
            direction={reminderPct >= 50 ? 'up' : reminderPct > 0 ? 'stable' : 'down'}
            detail={`${completedReminders} of ${reminders.length} reminders completed`}
            explanation="Reminder completion tracks how many of your smart health reminders you've acted on today. Completing reminders builds consistent preventive health habits."
          />
        </div>
      </div>

      {/* Past → Now → Next Timeline */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <h2 className="text-base font-bold text-[#1F2937] mb-5 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#0EA5A4]" />
          Wellness Journey: Past → Now → Next
        </h2>
        <div className="grid grid-cols-3 gap-3 sm:gap-6 text-center">
          {[
            {
              label: 'PAST', icon: '📋',
              bg: '#F9FAFB', border: '#E5E7EB',
              labelColor: '#6B7280',
              text: 'Recent patterns',
              sub: 'Your logged history shows an active preventive routine.',
              tag: 'Historical',
            },
            {
              label: 'NOW', icon: '⚡',
              bg: '#F0FDFA', border: '#99F6E4',
              labelColor: '#0F766E',
              text: "Today's state",
              sub: `Health Score: ${healthScore}/100 based on today's entries.`,
              tag: 'Current',
            },
            {
              label: 'NEXT', icon: '🔮',
              bg: '#F0FDFA', border: '#99F6E4',
              labelColor: '#0EA5A4',
              text: 'Wellness trend',
              sub: 'If current habits continue, your score is expected to remain stable.',
              tag: 'Projected',
            },
          ].map(({ label, icon, bg, border, labelColor, text, sub, tag }) => (
            <div key={label} className="relative p-4 rounded-2xl border space-y-2" style={{ backgroundColor: bg, borderColor: border }}>
              <div className="text-2xl">{icon}</div>
              <div className="text-[10px] font-black uppercase tracking-widest" style={{ color: labelColor }}>{label}</div>
              <div className="text-xs font-bold text-[#1F2937]">{text}</div>
              <div className="text-[10px] text-[#6B7280] leading-relaxed">{sub}</div>
              <div className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E5E7EB] text-[#6B7280] font-medium inline-block">{tag}</div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-[#9CA3AF] mt-4 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0EA5A4]" />
          Projections are illustrative wellness trends only — not clinical predictions. Consult your healthcare provider for medical advice.
        </p>
      </div>

      {/* Today's Health Mission */}
      <div
        className="rounded-2xl p-6 text-white overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #0EA5A4 0%, #0D9488 100%)',
          boxShadow: '0 8px 24px rgba(14,165,164,0.25), 0 4px 8px rgba(14,165,164,0.15)',
        }}
      >
        <div className="absolute top-[-30%] right-[-10%] w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 70%)' }} />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🎯</span>
                <h2 className="text-base font-extrabold">Today's Health Mission</h2>
              </div>
              <p className="text-white/70 text-xs">Complete your daily wellness tasks to improve your score</p>
            </div>
            {/* Mission progress ring */}
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-16 h-16 -rotate-90">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.90)" strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={missionCirc}
                  strokeDashoffset={missionOffset}
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-black">{missionPct}%</span>
              </div>
            </div>
          </div>
          <div className="space-y-2.5">
            {missionTasks.map(task => (
              <button
                key={task.id}
                onClick={() => setMissionTasks(prev => prev.map(t => t.id === task.id ? { ...t, done: !t.done } : t))}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer text-left ${
                  task.done
                    ? 'bg-white/20 border-white/30 text-white'
                    : 'bg-white/10 border-white/15 text-white/90 hover:bg-white/20'
                }`}
              >
                {task.done
                  ? <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-white" />
                  : <Circle className="w-4 h-4 flex-shrink-0 text-white/40" />
                }
                <span className={`text-xs font-semibold ${task.done ? 'line-through text-white/60' : ''}`}>{task.label}</span>
                {task.done && <span className="ml-auto text-[10px] text-white/80 font-bold">+1pt</span>}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/15 flex items-center justify-between">
            <div className="text-xs text-white/60">Wellness points: <span className="text-white font-bold">{healthScore} → {Math.min(100, healthScore + missionCompleted * 2)}</span></div>
            <button onClick={() => onNavigate('insights')} className="flex items-center gap-1 text-xs text-white/80 hover:text-white font-semibold cursor-pointer">
              View Insights <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick nav */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Droplets, label: 'Log Water', page: 'hydration' as ActiveNavPage },
          { icon: Pill, label: 'Medicines', page: 'medicines' as ActiveNavPage },
          { icon: Zap, label: 'AI Assistant', page: 'ai-assistant' as ActiveNavPage },
          { icon: Target, label: 'Reminders', page: 'reminders' as ActiveNavPage },
        ].map(({ icon: Icon, label, page }) => (
          <button key={label} onClick={() => onNavigate(page)}
            className="bg-white rounded-2xl border border-[#E5E7EB] p-4 flex flex-col items-center gap-2 hover:border-[#99F6E4] hover:bg-[#F0FDFA] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Icon className="w-5 h-5 text-[#0EA5A4]" />
            </div>
            <span className="text-xs font-bold text-[#1F2937]">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
