import React, { useState } from 'react';
import {
  Brain,
  ShieldCheck,
  TrendingUp,
  Minus,
  TrendingDown,
  Activity,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';

// SVG Radar/Spider chart — all teal colored
const RadarChart: React.FC<{ data: { label: string; value: number; color: string }[] }> = ({ data }) => {
  const size = 260;
  const center = size / 2;
  const maxR = 100;
  const n = data.length;
  const angles = data.map((_, i) => (i * 2 * Math.PI) / n - Math.PI / 2);

  const toPoint = (angle: number, r: number) => ({
    x: center + r * Math.cos(angle),
    y: center + r * Math.sin(angle),
  });

  const gridLevels = [25, 50, 75, 100];

  const dataPoints = data.map((d, i) => toPoint(angles[i], (d.value / 100) * maxR));
  const polyPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ' Z';

  return (
    <div className="flex justify-center">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-xs sm:max-w-sm">
        {/* Grid circles */}
        {gridLevels.map(level => (
          <circle
            key={level}
            cx={center} cy={center}
            r={(level / 100) * maxR}
            fill="none"
            stroke="rgba(14,165,164,0.15)"
            strokeWidth="1"
          />
        ))}
        {/* Grid spokes */}
        {data.map((_, i) => {
          const p = toPoint(angles[i], maxR);
          return <line key={i} x1={center} y1={center} x2={p.x.toFixed(1)} y2={p.y.toFixed(1)} stroke="rgba(14,165,164,0.15)" strokeWidth="1" />;
        })}
        {/* Data polygon — teal fill */}
        <path d={polyPath} fill="rgba(14,165,164,0.12)" stroke="#0EA5A4" strokeWidth="2" strokeLinejoin="round" />
        {/* Data points — teal dots */}
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="5" fill="#0EA5A4" stroke="white" strokeWidth="2"
            style={{ filter: 'drop-shadow(0 1px 2px rgba(14,165,164,0.40))' }} />
        ))}
        {/* Labels */}
        {data.map((d, i) => {
          const p = toPoint(angles[i], maxR + 24);
          return (
            <text key={i} x={p.x.toFixed(1)} y={p.y.toFixed(1)}
              textAnchor="middle" dominantBaseline="middle"
              fill="#6B7280" style={{ fontSize: 10, fontWeight: 600, fontFamily: 'inherit' }}>
              {d.label}
            </text>
          );
        })}
        {/* Level labels */}
        {[25, 50, 75].map(l => (
          <text key={l} x={center + 4} y={center - (l / 100) * maxR + 4}
            fill="#9CA3AF" style={{ fontSize: 8, fontFamily: 'inherit' }}>{l}</text>
        ))}
      </svg>
    </div>
  );
};

const PatternBar: React.FC<{ label: string; value: number; status: 'Stable' | 'Improving' | 'Needs attention'; color: string }> = ({
  label, value, status, color
}) => {
  const statusCfg = {
    Stable: {
      cls: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]',
      icon: <Minus className="w-3 h-3" />,
    },
    Improving: {
      cls: 'text-[#15803D] bg-[#F0FDF4] border-[#BBF7D0]',
      icon: <TrendingUp className="w-3 h-3" />,
    },
    'Needs attention': {
      cls: 'text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]',
      icon: <TrendingDown className="w-3 h-3" />,
    },
  }[status];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#1F2937]">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#1F2937]">{value}%</span>
          <span className={`flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusCfg.cls}`}>
            {statusCfg.icon}{status}
          </span>
        </div>
      </div>
      <div className="w-full bg-[#F3F4F6] rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
};

export const HealthPatternsPage: React.FC = () => {
  const {
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayMedicinesTaken,
    todayMedicinesTotal,
    todayMealsCompleted,
    todayMealsTotal,
    reminders,
  } = useHealthData();

  const hydrationPct = todayWaterGoalMl > 0 ? Math.min(100, Math.round((todayWaterTotalMl / todayWaterGoalMl) * 100)) : 0;
  const medPct = todayMedicinesTotal > 0 ? Math.round((todayMedicinesTaken / todayMedicinesTotal) * 100) : 100;
  const mealPct = todayMealsTotal > 0 ? Math.round((todayMealsCompleted / todayMealsTotal) * 100) : 0;
  const reminderPct = reminders.length > 0 ? Math.round((reminders.filter(r => r.status === 'Completed').length / reminders.length) * 100) : 0;
  const activityPct = 65; // sample — activity tracking not yet a data source
  const wellnessPct = Math.round((hydrationPct + medPct + mealPct + reminderPct + activityPct) / 5);

  // All teal color for radar chart
  const radarData = [
    { label: 'Sleep',      value: 70,          color: '#0EA5A4' },
    { label: 'Hydration',  value: hydrationPct, color: '#0EA5A4' },
    { label: 'Activity',   value: activityPct,  color: '#0EA5A4' },
    { label: 'Nutrition',  value: mealPct,      color: '#0EA5A4' },
    { label: 'Medication', value: medPct,       color: '#0EA5A4' },
    { label: 'Wellness',   value: wellnessPct,  color: '#0EA5A4' },
  ];

  const patterns: { label: string; value: number; status: 'Stable' | 'Improving' | 'Needs attention'; color: string }[] = [
    { label: 'Hydration Pattern',    value: hydrationPct, status: hydrationPct >= 70 ? 'Stable'   : 'Needs attention', color: '#0EA5A4' },
    { label: 'Medication Adherence', value: medPct,       status: medPct >= 90       ? 'Improving' : medPct >= 70 ? 'Stable' : 'Needs attention', color: '#0EA5A4' },
    { label: 'Meal Routine',         value: mealPct,      status: mealPct >= 60      ? 'Stable'   : 'Needs attention', color: '#0EA5A4' },
    { label: 'Reminder Completion',  value: reminderPct,  status: reminderPct >= 70  ? 'Improving' : reminderPct >= 40 ? 'Stable' : 'Needs attention', color: '#0EA5A4' },
    { label: 'Activity (Est.)',      value: activityPct,  status: 'Stable',            color: '#0EA5A4' },
    { label: 'Overall Wellness',     value: wellnessPct,  status: wellnessPct >= 65  ? 'Stable'   : 'Needs attention', color: '#0EA5A4' },
  ];

  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);

  const insightMap: Record<string, string> = {
    'Hydration Pattern': 'Your hydration pattern reflects how consistently you log water relative to your personal goal. Logging water throughout the day rather than all at once is a common wellness strategy.',
    'Medication Adherence': "Medication adherence is your rate of marking scheduled doses as taken. MedTwin AI tracks what you log — always follow your prescriber's instructions.",
    'Meal Routine': "Your meal pattern reflects how many of today's logged meals you have marked as completed. A consistent meal schedule supports energy balance.",
    'Reminder Completion': 'Reminder completion rate shows how many of your smart health reminders you act on. Consistent completion builds strong preventive health habits.',
    'Activity (Est.)': 'Activity is currently an estimated indicator. Future versions of MedTwin AI may support direct activity tracking integrations.',
    'Overall Wellness': 'Your overall wellness pattern is a composite of all tracked categories. It reflects the consistency of your preventive health routine as recorded in the app.',
  };

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">Pattern Visualization — Not Clinical:</strong> The Health Pattern Engine visualizes patterns in your logged app data only. It does not represent clinical measurements, diagnose conditions, or predict disease.
        </div>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
          <Brain className="w-5 h-5 text-[#0EA5A4]" />
          Your Health Pattern
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">Visual pattern engine based on your tracked wellness data.</p>
      </div>

      {/* Radar */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-6"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937] flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#0EA5A4]" /> Wellness Pattern Radar
            </h2>
            <p className="text-xs text-[#9CA3AF] mt-0.5">Six-axis pattern visualization from your logged data</p>
          </div>
        </div>
        <RadarChart data={radarData} />
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {radarData.map(d => (
            <div key={d.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5A4]" />
              <span className="text-[11px] text-[#6B7280] font-medium">{d.label}: <strong className="text-[#1F2937]">{d.value}%</strong></span>
            </div>
          ))}
        </div>
      </div>

      {/* Pattern bars */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-5"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">Detailed Pattern Analysis</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Click any pattern bar to learn more</p>
          </div>
        </div>
        <div className="space-y-4">
          {patterns.map(p => (
            <div key={p.label}>
              <button
                onClick={() => setSelectedPattern(selectedPattern === p.label ? null : p.label)}
                className="w-full text-left cursor-pointer hover:opacity-80 transition-opacity"
              >
                <PatternBar label={p.label} value={p.value} status={p.status} color={p.color} />
              </button>
              {selectedPattern === p.label && (
                <div className="mt-2 p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[11px] text-[#0F766E] leading-relaxed">
                  {insightMap[p.label]}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* What MedTwin Noticed */}
      <div
        className="bg-[#1F2937] rounded-2xl p-6 text-white"
        style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)' }}
      >
        <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#0EA5A4]" /> What MedTwin Noticed
        </h2>
        <div className="space-y-3">
          {[
            medPct >= 80 && { text: 'Your medication adherence pattern is strong today. Consistent logging helps maintain your preventive routine.' },
            hydrationPct >= 60 && { text: 'Hydration tracking is active. You have logged multiple water entries today, which supports your daily goal.' },
            reminderPct < 50 && { text: 'Several smart reminders remain pending. Completing them consistently strengthens your routine pattern over time.' },
            mealPct < 40 && { text: 'Meal logging is low for today. Tracking meals regularly provides a fuller picture of your daily wellness routine.' },
          ].filter(Boolean).slice(0, 3).map((item: any, i) => (
            <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0EA5A4] flex-shrink-0 mt-1.5" />
              <p className="text-xs text-white/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[#9CA3AF] mt-4">
          These observations reflect your logged app data — not clinical assessments.
        </p>
      </div>
    </div>
  );
};
