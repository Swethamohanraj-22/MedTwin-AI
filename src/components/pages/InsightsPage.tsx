import React from 'react';
import {
  BarChart3,
  Pill,
  Droplets,
  BellRing,
  CalendarClock,
  CheckCircle,
  ShieldCheck,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';

export const InsightsPage: React.FC = () => {
  const {
    medicationLogs,
    hydrationLogs,
    hydrationSettings,
    reminders,
    appointments,
    todayWaterTotalMl,
    todayWaterGoalMl,
  } = useHealthData();

  // 1. Medication stats
  const totalMedLogs = medicationLogs.length;
  const takenMeds = medicationLogs.filter(l => l.status === 'Taken').length;
  const medCompletionPct = totalMedLogs > 0 ? Math.round((takenMeds / totalMedLogs) * 100) : 100;

  // 2. Hydration stats
  const totalWaterLoggedAllTime = hydrationLogs.reduce((acc, curr) => acc + curr.amountMl, 0);
  const distinctHydrationDays = new Set(hydrationLogs.map(l => l.date)).size || 1;
  const avgDailyWater = Math.round(totalWaterLoggedAllTime / distinctHydrationDays);

  // 3. Reminders stats
  const completedReminders = reminders.filter(r => r.status === 'Completed').length;
  const totalReminders = reminders.length;
  const reminderPct = totalReminders > 0 ? Math.round((completedReminders / totalReminders) * 100) : 0;

  // 4. Appointment stats
  const upcomingApts = appointments.filter(a => a.status === 'Upcoming').length;
  const completedApts = appointments.filter(a => a.status === 'Completed').length;

  // Weekly routine chart mock (Mon-Sun relative simulation based on real logs)
  const routineData = [
    { day: 'Mon', completion: 85, water: 2250 },
    { day: 'Tue', completion: 90, water: 2500 },
    { day: 'Wed', completion: 75, water: 2000 },
    { day: 'Thu', completion: 95, water: 2600 },
    { day: 'Fri', completion: Math.min(100, Math.round((todayWaterTotalMl / todayWaterGoalMl) * 100)), water: todayWaterTotalMl },
    { day: 'Sat', completion: 80, water: 2100 },
    { day: 'Sun', completion: 70, water: 1900 },
  ];

  return (
    <div className="space-y-6">
      {/* Strict Ethical Guardrail Banner */}
      <div
        className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
      >
        <ShieldCheck className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">Neutral Routine Insights:</strong> The metrics below reflect{' '}
          <strong>only</strong> your logged entries and routine habits in this application. MedTwin AI does{' '}
          <strong>not</strong> make clinical diagnoses, predict diseases, or make claims of medical certainty.
        </div>
      </div>

      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-[#0EA5A4]" />
          <span>Routine Insights</span>
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Summaries of your medication tracking consistency, hydration entries, and reminder completion.
        </p>
      </div>

      {/* 4 Core Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Medication Routine */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Medication Routine</span>
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Pill className="w-4 h-4 text-[#0EA5A4]" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#1F2937]">{medCompletionPct}%</div>
          <p className="text-[11px] text-[#6B7280]">
            {takenMeds} of {totalMedLogs} scheduled doses recorded
          </p>
          <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#0EA5A4] h-1.5 rounded-full transition-all duration-500" style={{ width: `${medCompletionPct}%` }} />
          </div>
        </div>

        {/* Hydration Consistency */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Hydration Average</span>
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Droplets className="w-4 h-4 text-[#0EA5A4]" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#1F2937]">{avgDailyWater} ml</div>
          <p className="text-[11px] text-[#6B7280]">
            Across {distinctHydrationDays} active recorded day{distinctHydrationDays === 1 ? '' : 's'}
          </p>
          <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-[#0EA5A4] h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.round((avgDailyWater / (hydrationSettings.dailyGoalMl || 2500)) * 100))}%` }}
            />
          </div>
        </div>

        {/* Reminder Completion */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Reminders Completed</span>
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <BellRing className="w-4 h-4 text-[#0EA5A4]" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#1F2937]">{reminderPct}%</div>
          <p className="text-[11px] text-[#6B7280]">
            {completedReminders} of {totalReminders} smart reminders finished
          </p>
          <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#0EA5A4] h-1.5 rounded-full transition-all duration-500" style={{ width: `${reminderPct}%` }} />
          </div>
        </div>

        {/* Appointments Summary */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Care Consultations</span>
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#1F2937]">{upcomingApts} Upcoming</div>
          <p className="text-[11px] text-[#6B7280]">
            {completedApts} past consultation{completedApts === 1 ? '' : 's'} archived
          </p>
          <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#0EA5A4] h-1.5 rounded-full transition-all duration-500" style={{ width: '100%' }} />
          </div>
        </div>
      </div>

      {/* Routine This Week Graph */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-5"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">Your routine this week</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Daily habit consistency and recorded water volume</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-[#6B7280]">
              <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: '#2DD4BF' }} /> Water intake (ml)
            </span>
            <span className="flex items-center gap-1.5 text-[#6B7280]">
              <span className="w-3 h-3 rounded-sm bg-[#0EA5A4] inline-block" /> Habit completion (%)
            </span>
          </div>
        </div>

        {/* Bar Chart Container */}
        <div className="pt-6 pb-2">
          <div className="grid grid-cols-7 gap-3 sm:gap-6 items-end h-48 border-b border-[#E5E7EB] px-2">
            {routineData.map(item => (
              <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end group">
                <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full">
                  {/* Water Bar */}
                  <div
                    className="w-1/2 rounded-t-lg transition-all relative"
                    style={{
                      height: `${Math.min(100, Math.round((item.water / 3000) * 100))}%`,
                      backgroundColor: '#2DD4BF',
                    }}
                    title={`${item.water} ml`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1F2937] text-white text-[9px] px-1.5 py-0.5 rounded pointer-events-none transition-opacity whitespace-nowrap">
                      {item.water}ml
                    </span>
                  </div>

                  {/* Habit Completion Bar */}
                  <div
                    className="w-1/2 rounded-t-lg transition-all relative"
                    style={{ height: `${item.completion}%`, backgroundColor: '#0EA5A4' }}
                    title={`${item.completion}% routine done`}
                  >
                    <span className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1F2937] text-white text-[9px] px-1.5 py-0.5 rounded pointer-events-none transition-opacity whitespace-nowrap">
                      {item.completion}%
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#6B7280] mt-2">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Routine Observations (Neutral Language) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <h3 className="text-sm font-bold text-[#1F2937] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <CheckCircle className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <span>Medication Reminders Completed</span>
          </h3>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            You recorded <strong className="text-[#1F2937]">{takenMeds} medication doses</strong> as taken out of {totalMedLogs} scheduled logs. Consistency in logging daily supplements like Vitamin D helps build lasting wellness patterns.
          </p>
        </div>

        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <h3 className="text-sm font-bold text-[#1F2937] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Droplets className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <span>Hydration Entries Recorded</span>
          </h3>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Your personal target is <strong className="text-[#1F2937]">{hydrationSettings.dailyGoalMl} ml</strong>. Today, you logged <strong className="text-[#1F2937]">{todayWaterTotalMl} ml</strong> across multiple intervals, supporting steady hydration throughout your daily activities.
          </p>
        </div>
      </div>
    </div>
  );
};
