import React, { useState } from 'react';
import {
  AlertTriangle,
  Droplets,
  Pill,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  TrendingDown,
  CheckCircle2,
  Info,
  Activity,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';

interface SignalItemProps {
  icon: React.ElementType;
  severity: 'info' | 'caution' | 'positive';
  title: string;
  description: string;
  action: string;
  actionDetail: string;
  learnDetail: string;
}

const SignalItem: React.FC<SignalItemProps> = ({ icon: Icon, severity, title, description, action, learnDetail }) => {
  const [expanded, setExpanded] = useState(false);

  const cfg = {
    info: {
      border: 'border-[#E5E7EB]',
      headerBg: 'bg-[#F0FDFA]',
      iconBg: 'bg-[#F0FDFA]',
      iconColor: 'text-[#0EA5A4]',
      tagBg: 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]',
      label: 'Info',
      expandBg: 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]',
      learnColor: 'text-[#0EA5A4]',
    },
    caution: {
      border: 'border-[#FDE68A]',
      headerBg: 'bg-[#FFFBEB]',
      iconBg: 'bg-[#FFFBEB]',
      iconColor: 'text-[#92400E]',
      tagBg: 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]',
      label: 'Pattern Notice',
      expandBg: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
      learnColor: 'text-[#92400E]',
    },
    positive: {
      border: 'border-[#BBF7D0]',
      headerBg: 'bg-[#F0FDF4]',
      iconBg: 'bg-[#F0FDF4]',
      iconColor: 'text-[#15803D]',
      tagBg: 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]',
      label: 'Positive Signal',
      expandBg: 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]',
      learnColor: 'text-[#15803D]',
    },
  }[severity];

  return (
    <div
      className={`bg-white rounded-2xl border ${cfg.border} overflow-hidden transition-all duration-200 hover:shadow-md`}
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
    >
      <div className={`p-5 ${cfg.headerBg}`}>
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg} border ${cfg.border}`}>
            <Icon className={`w-5 h-5 ${cfg.iconColor}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-sm font-bold text-[#1F2937]">{title}</h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${cfg.tagBg}`}>{cfg.label}</span>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
      <div className="px-5 py-3 border-t border-[#F3F4F6] space-y-2">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-3.5 h-3.5 text-[#92400E] flex-shrink-0 mt-0.5" />
          <div>
            <span className="text-[11px] font-bold text-[#1F2937] block">Preventive Action</span>
            <span className="text-xs text-[#6B7280]">{action}</span>
          </div>
        </div>
        {expanded && (
          <div className={`p-3 rounded-xl border text-[11px] leading-relaxed ${cfg.expandBg}`}>
            <span className="font-bold block mb-1">Learn why:</span>
            {learnDetail}
          </div>
        )}
        <button
          onClick={() => setExpanded(v => !v)}
          className={`flex items-center gap-1 text-[11px] font-semibold hover:underline cursor-pointer ${cfg.learnColor}`}
        >
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          {expanded ? 'Less info' : 'Learn why'}
        </button>
      </div>
    </div>
  );
};

export const WellnessSignalsPage: React.FC = () => {
  const {
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayMedicinesTaken,
    todayMedicinesTotal,
    reminders,
    hydrationLogs,
  } = useHealthData();

  const hydrationPct = todayWaterGoalMl > 0 ? Math.round((todayWaterTotalMl / todayWaterGoalMl) * 100) : 0;
  const medPct = todayMedicinesTotal > 0 ? Math.round((todayMedicinesTaken / todayMedicinesTotal) * 100) : 100;
  const pendingReminders = reminders.filter(r => r.status === 'Pending').length;
  const distinctDays = new Set(hydrationLogs.map(l => l.date)).size;

  return (
    <div className="space-y-6">
      {/* Safety notice */}
      <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">Pattern Awareness — Not Diagnosis:</strong> MedTwin AI identifies patterns in your logged data to support preventive wellness habits. These signals do <strong>not</strong> diagnose disease or replace qualified healthcare advice.
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#0EA5A4]" />
            Wellness Signals
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Patterns identified from your logged health data to support preventive action.
          </p>
        </div>
      </div>

      {/* Summary strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: 'Hydration',
            value: `${hydrationPct}%`,
            icon: Droplets,
            good: hydrationPct >= 70,
          },
          {
            label: 'Medication',
            value: `${medPct}%`,
            icon: Pill,
            good: medPct >= 80,
          },
          {
            label: 'Pending',
            value: String(pendingReminders),
            icon: AlertTriangle,
            good: pendingReminders === 0,
          },
        ].map(({ label, value, icon: Icon, good }) => (
          <div
            key={label}
            className={`p-3 rounded-2xl border text-center transition-all ${
              good
                ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                : 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]'
            }`}
          >
            <Icon className="w-4 h-4 mx-auto mb-1" />
            <div className="text-lg font-black">{value}</div>
            <div className="text-[10px] font-semibold opacity-80">{label}</div>
          </div>
        ))}
      </div>

      {/* Signals */}
      <div className="space-y-3">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">Active Wellness Signals</h2>
            <p className="text-xs text-[#6B7280] mt-0.5 flex items-center gap-1">
              <Info className="w-3 h-3 text-[#0EA5A4]" />
              Tap any signal to expand details
            </p>
          </div>
        </div>

        <SignalItem
          icon={Droplets}
          severity={hydrationPct >= 70 ? 'positive' : 'caution'}
          title={hydrationPct >= 70 ? 'Good Hydration Progress' : 'Hydration Below Personal Target'}
          description={`You have logged ${todayWaterTotalMl}ml of water today — ${hydrationPct}% of your ${todayWaterGoalMl}ml personal goal. ${hydrationPct < 70 ? 'Your intake is currently below your target for today.' : 'You are on track with your hydration goal.'}`}
          action={hydrationPct >= 70 ? 'Keep sipping water consistently throughout the day.' : 'Consider logging another glass now. Aim to reach your personal daily target by evening.'}
          actionDetail="Your water goal is user-defined. You can adjust it anytime in the Hydration section."
          learnDetail="Staying hydrated supports energy levels and general wellness. Your logged data shows your intake history across recorded days. Regular hydration logging helps you identify patterns and build consistent daily habits."
        />
        <SignalItem
          icon={Pill}
          severity={medPct >= 80 ? 'positive' : medPct > 0 ? 'caution' : 'info'}
          title={medPct >= 80 ? 'Strong Medication Adherence' : 'Medication Doses Pending'}
          description={`${todayMedicinesTaken} of ${todayMedicinesTotal} scheduled medication doses have been marked as taken today. ${medPct < 80 ? 'Some doses are still pending.' : 'Your medication routine is going well today.'}`}
          action={medPct >= 80 ? 'Continue maintaining your medication schedule.' : 'Check your pending doses in My Medicines and mark them as taken when appropriate.'}
          actionDetail="Always take medications exactly as prescribed by your doctor or pharmacist. MedTwin AI does not change or recommend medication dosages."
          learnDetail="Consistent medication logging helps you track whether you've taken scheduled supplements or prescribed medications. MedTwin AI only reflects what you log — always consult your healthcare provider for actual medication advice."
        />
        <SignalItem
          icon={TrendingDown}
          severity={pendingReminders === 0 ? 'positive' : 'info'}
          title={pendingReminders === 0 ? 'All Reminders Completed' : `${pendingReminders} Smart Reminder${pendingReminders === 1 ? '' : 's'} Pending`}
          description={pendingReminders === 0 ? 'You have completed all scheduled smart reminders for today. Excellent routine consistency!' : `You have ${pendingReminders} reminder${pendingReminders === 1 ? '' : 's'} not yet marked as completed. Check your Reminder Center for details.`}
          action={pendingReminders === 0 ? 'Great job! Review your routine in the Insights section.' : 'Visit the Smart Reminder Center to review and complete pending items.'}
          actionDetail="Smart reminders help build consistent daily habits. Completing them supports a stronger routine over time."
          learnDetail="Your reminder completion rate reflects how consistently you engage with your preventive health routine. Higher completion rates correlate with more consistent wellness habits in the app data."
        />
        <SignalItem
          icon={CheckCircle2}
          severity="positive"
          title="Hydration Logged Over Multiple Days"
          description={`You have recorded hydration data across ${distinctDays} day${distinctDays === 1 ? '' : 's'} in your app history. Consistent logging helps identify personal hydration patterns over time.`}
          action="Continue logging water intake daily to build a richer picture of your hydration habits."
          actionDetail="The more days you log, the more meaningful your hydration trend becomes in the Insights section."
          learnDetail="Longitudinal hydration data in MedTwin AI allows you to notice patterns in when you drink more or less water. Over time, this helps you schedule hydration reminders more effectively."
        />
      </div>

      {/* Disclaimer */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-5 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <ShieldCheck className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#6B7280] leading-relaxed">
          <strong className="text-[#1F2937] block mb-1">MedTwin AI is a Preventive Wellness Companion</strong>
          These signals reflect patterns in your <em>logged app data</em> only. They are not medical diagnoses, clinical assessments, or treatment recommendations. If you are experiencing any health concerns, please consult a qualified healthcare professional.
        </div>
      </div>
    </div>
  );
};
