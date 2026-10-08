import React from 'react';
import {
  Pill,
  Droplets,
  Utensils,
  CalendarClock,
  FolderHeart,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Calendar,
  Check,
  Activity,
  Brain,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';
import { StatusBadge } from '../common/StatusBadge';
import type { ActiveNavPage } from '../../types';
import { getTodayDateStr } from '../../lib/demoData';

interface DashboardPageProps {
  onNavigate: (page: ActiveNavPage) => void;
  onOpenQuickAction: (tab?: 'medicine' | 'water' | 'meal' | 'appointment' | 'record') => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigate,
  onOpenQuickAction,
}) => {
  const { user } = useAuth();
  const {
    medicines,
    medicationLogs,
    markMedicationStatus,
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayWaterPercentage,
    logWater,
    meals,
    toggleMealCompleted,
    nextAppointment,
    timeline,
    pendingRemindersCount,
    todayMedicinesTaken,
    todayMedicinesTotal,
    todayMealsCompleted,
    todayMealsTotal,
  } = useHealthData();

  const todayStr = getTodayDateStr();
  const todayLogs = medicationLogs.filter(log => log.date === todayStr);

  const todayDateFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  const todayTimeline = timeline.filter(t => t.date === todayStr).slice(0, 6);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = user?.fullName?.split(' ')[0] || 'there';

  // Compute a simple health score from today's data
  const hydrationPct = todayWaterGoalMl > 0 ? Math.min(100, Math.round((todayWaterTotalMl / todayWaterGoalMl) * 100)) : 0;
  const medPct = todayMedicinesTotal > 0 ? Math.round((todayMedicinesTaken / todayMedicinesTotal) * 100) : 100;
  const mealPct = todayMealsTotal > 0 ? Math.round((todayMealsCompleted / todayMealsTotal) * 100) : 0;
  const healthScore = Math.round((hydrationPct * 0.25) + (medPct * 0.35) + (mealPct * 0.20) + (pendingRemindersCount > 0 ? 20 : 40));

  return (
    <div className="space-y-6 pb-8">
      {/* HERO WELCOME BANNER */}
      <div
        className="relative rounded-2xl p-6 sm:p-8 text-white overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0EA5A4 0%, #0D9488 100%)',
          boxShadow: '0 8px 24px rgba(14,165,164,0.25), 0 4px 8px rgba(14,165,164,0.15)',
        }}
      >
        {/* Subtle decorative circles */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-40%] right-[-5%] w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 70%)' }} />
          <div className="absolute bottom-[-30%] left-[-5%] w-60 h-60 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)' }} />
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,60 L120,60 L138,30 L152,90 L165,20 L180,60 L350,60" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeLinecap="round" style={{ strokeDasharray: 500, strokeDashoffset: 500, animation: 'ecg-draw 3s ease-out infinite' }} />
            <circle cx="92%" cy="28%" r="55" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="6 4" />
            <circle cx="92%" cy="28%" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
              <span className="w-2 h-2 rounded-full bg-white/80 animate-pulse" />
              <span>Living Health Twin • Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {greeting}, {firstName}!
            </h1>
            <p className="text-xs sm:text-sm text-white/75 font-normal leading-relaxed">
              Here's what your Health Twin noticed today.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs text-white/60">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {todayDateFormatted}
              </span>
              <span>•</span>
              <span className="text-white font-medium">
                {pendingRemindersCount} pending reminder{pendingRemindersCount === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 flex-shrink-0">
            <button
              onClick={() => onNavigate('health-twin')}
              className="px-4 py-2.5 bg-white text-[#0F766E] hover:bg-[#F0FDFA] font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              <span>View Health Twin</span>
            </button>
            <button
              onClick={() => onNavigate('ai-assistant')}
              className="px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-xl border border-white/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white" />
              <span>Ask MedTwin AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* HEALTH TWIN TEASER + AI INSIGHT ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Health Score mini */}
        <button
          onClick={() => onNavigate('health-twin')}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-4 text-left group transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.06)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)')}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#6B7280]">Health Score</span>
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Brain className="w-4 h-4 text-[#0EA5A4] group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#1F2937] mb-1">{healthScore}</div>
          <div className="text-[11px] text-[#15803D] font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Based on today's logs
          </div>
          <div className="w-full bg-[#F3F4F6] rounded-full h-1.5 mt-2 overflow-hidden">
            <div className="h-1.5 rounded-full bg-[#0EA5A4] transition-all duration-700" style={{ width: `${healthScore}%` }} />
          </div>
          <div className="text-[10px] text-[#0EA5A4] font-semibold mt-2 flex items-center gap-1">
            Open Health Twin <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        {/* Hydration mini */}
        <button
          onClick={() => onNavigate('hydration')}
          className="bg-[#F0FDFA] rounded-2xl border border-[#99F6E4] p-4 text-left group transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.06)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)')}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#0F766E]">Hydration</span>
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center">
              <Droplets className="w-4 h-4 text-[#0EA5A4] group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="text-3xl font-black text-[#1F2937] mb-1">{hydrationPct}%</div>
          <div className="text-[11px] text-[#6B7280]">{todayWaterTotalMl} / {todayWaterGoalMl} ml</div>
          <div className="w-full bg-white rounded-full h-1.5 mt-2 overflow-hidden border border-[#99F6E4]">
            <div className="h-1.5 rounded-full bg-[#0EA5A4] transition-all duration-700" style={{ width: `${hydrationPct}%` }} />
          </div>
          <div className="text-[10px] text-[#0EA5A4] font-semibold mt-2 flex items-center gap-1">
            Log Water <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        {/* MedTwin AI Insight */}
        <button
          onClick={() => onNavigate('wellness-signals')}
          className="bg-white rounded-2xl border border-[#E5E7EB] p-4 text-left group transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.06)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)')}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#0F766E]">MedTwin Insight</span>
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#0EA5A4] group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <p className="text-xs text-[#1F2937] leading-relaxed">
            {medPct >= 80
              ? 'Medication adherence is strong today. Keep maintaining your routine.'
              : hydrationPct < 60
              ? 'Hydration is below your personal target. Consider logging water now.'
              : pendingRemindersCount > 2
              ? `You have ${pendingRemindersCount} pending reminders. Complete them to maintain your routine.`
              : 'Your routine looks consistent today. Check Wellness Signals for details.'}
          </p>
          <div className="text-[10px] text-[#0EA5A4] font-semibold mt-3 flex items-center gap-1">
            View Signals <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </div>

      {/* Quick Action Bar */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-4"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-3">
          Quick Actions
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <button onClick={() => onOpenQuickAction('medicine')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer">
            <Pill className="w-4 h-4 text-[#0EA5A4]" />
            <span>Add Medicine</span>
          </button>
          <button onClick={() => onOpenQuickAction('water')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer">
            <Droplets className="w-4 h-4 text-[#0EA5A4]" />
            <span>Log Water</span>
          </button>
          <button onClick={() => onOpenQuickAction('meal')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer">
            <Utensils className="w-4 h-4 text-[#0EA5A4]" />
            <span>Add Meal</span>
          </button>
          <button onClick={() => onOpenQuickAction('appointment')}
            className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer">
            <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />
            <span>Add Appointment</span>
          </button>
          <button onClick={() => onOpenQuickAction('record')}
            className="col-span-2 sm:col-span-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer">
            <FolderHeart className="w-4 h-4 text-[#0EA5A4]" />
            <span>Upload Record</span>
          </button>
        </div>
      </div>

      {/* Main Core Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Medicines Card */}
          <div
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6] mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <Pill className="w-5 h-5 text-[#0EA5A4]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Today's Medicines</h3>
                  <p className="text-[11px] text-[#9CA3AF]">Scheduled doses and adherence status</p>
                </div>
              </div>
              <button onClick={() => onNavigate('medicines')}
                className="text-xs font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {todayLogs.length === 0 && medicines.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Pill className="w-6 h-6 text-[#0EA5A4]" />
                </div>
                <p className="text-xs text-[#6B7280]">No medicines scheduled for today.</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {(todayLogs.length > 0
                  ? todayLogs
                  : medicines.map(m => ({
                      id: `sched-${m.id}`,
                      medicineName: m.name,
                      dosage: m.dosage,
                      scheduledTime: m.time,
                      status: 'Pending' as const,
                      notes: m.notes,
                    }))
                ).map(log => (
                  <div key={log.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-[#F3F4F6] hover:border-[#E5E7EB] bg-[#F9FAFB] hover:bg-white transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold ${
                        log.status === 'Taken' ? 'bg-[#F0FDF4] text-[#15803D]'
                        : log.status === 'Missed' ? 'bg-[#FFF1F2] text-[#9F1239]'
                        : 'bg-[#FFFBEB] text-[#92400E]'
                      }`}>
                        {log.status === 'Taken' ? <Check className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-[#1F2937]">{log.medicineName}</h4>
                        <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF] mt-0.5">
                          <span>{log.dosage}</span>
                          <span>•</span>
                          <span className="font-medium text-[#6B7280]">{log.scheduledTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={log.status} />
                      {log.status !== 'Taken' && (
                        <button onClick={() => markMedicationStatus(log.id, 'Taken')}
                          className="px-2.5 py-1 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer">
                          Mark Taken
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Meals Card */}
          <div
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6] mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-[#0EA5A4]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Meal &amp; Nutrition Routine</h3>
                  <p className="text-[11px] text-[#9CA3AF]">Track daily meal routine progress</p>
                </div>
              </div>
              <button onClick={() => onNavigate('meals')}
                className="text-xs font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer">
                <span>View Meals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as const).map(type => {
                const mealItem = meals.find(m => m.mealType === type && m.date === todayStr);
                const isCompleted = mealItem ? mealItem.completed : false;
                return (
                  <div key={type} className={`p-3.5 rounded-xl border text-left transition-all ${
                    isCompleted ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                    : mealItem ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]'
                    : 'border-[#F3F4F6] bg-[#F9FAFB] text-[#9CA3AF]'
                  }`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold">{type}</span>
                      {mealItem && (
                        <button onClick={() => toggleMealCompleted(mealItem.id)}
                          className={`p-1 rounded-md cursor-pointer transition-colors ${
                            isCompleted ? 'text-[#15803D] bg-[#BBF7D0]' : 'text-[#9CA3AF] hover:text-[#0EA5A4]'
                          }`} title="Toggle completed">
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#6B7280] truncate font-medium">
                      {mealItem ? mealItem.name : 'Not logged yet'}
                    </p>
                    <span className="text-[10px] text-[#9CA3AF] mt-1 block">
                      {mealItem ? mealItem.time : 'Scheduled'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's Health Journey */}
          <div
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6] mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#1F2937]">Today's Health Journey</h3>
                <p className="text-[11px] text-[#9CA3AF]">Chronological activity logged by you today</p>
              </div>
              <button onClick={() => onNavigate('timeline')}
                className="text-xs font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer">
                <span>Full Timeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {todayTimeline.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-6 h-6 text-[#0EA5A4]" />
                </div>
                <p className="text-xs text-[#6B7280]">
                  No activities logged yet today. Use the Quick Action bar above!
                </p>
              </div>
            ) : (
              <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E5E7EB]">
                {todayTimeline.map(item => (
                  <div key={item.id} className="relative group">
                    <div className={`absolute -left-6 top-1 w-2.5 h-2.5 rounded-full border-2 border-white ring-2 ${
                      item.badgeColor === 'emerald' ? 'bg-[#22C55E] ring-[#BBF7D0]'
                      : item.badgeColor === 'blue' ? 'bg-[#0EA5A4] ring-[#99F6E4]'
                      : item.badgeColor === 'teal' ? 'bg-[#0EA5A4] ring-[#99F6E4]'
                      : item.badgeColor === 'purple' ? 'bg-[#0EA5A4] ring-[#99F6E4]'
                      : 'bg-[#F59E0B] ring-[#FDE68A]'
                    }`} />
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-xs font-bold text-[#1F2937]">{item.title}</h4>
                      <span className="text-[10px] text-[#9CA3AF] font-medium">{item.time}</span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-0.5">{item.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Hydration Widget */}
          <div
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6] mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-[#0EA5A4]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Hydration Progress</h3>
                  <p className="text-[11px] text-[#9CA3AF]">Self-defined daily water goal</p>
                </div>
              </div>
              <button onClick={() => onNavigate('hydration')}
                className="text-xs font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer">
                <span>Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="bg-[#F0FDFA] p-4 rounded-xl border border-[#99F6E4] text-center space-y-3">
              <div className="text-3xl font-extrabold text-[#1F2937] tracking-tight">
                {todayWaterTotalMl}{' '}
                <span className="text-sm font-normal text-[#6B7280]">/ {todayWaterGoalMl} ml</span>
              </div>
              <div className="w-full bg-white rounded-full h-3 overflow-hidden border border-[#99F6E4]">
                <div className="bg-[#0EA5A4] h-3 rounded-full transition-all duration-500"
                  style={{ width: `${todayWaterPercentage}%` }} />
              </div>
              <div className="flex items-center justify-between text-xs text-[#6B7280] font-medium px-1">
                <span>{todayWaterPercentage}% Completed</span>
                <span>{Math.max(0, todayWaterGoalMl - todayWaterTotalMl)} ml remaining</span>
              </div>
              {/* Quick buttons */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[250, 500, 750].map(amount => (
                  <button key={amount}
                    onClick={() => logWater(amount, `Quick +${amount}ml`)}
                    className="py-1.5 px-1 rounded-xl bg-white hover:bg-[#CCFBF1] border border-[#99F6E4] text-[#0F766E] text-[11px] font-bold transition-colors cursor-pointer">
                    +{amount}ml
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Appointment Card */}
          <div
            className="bg-white rounded-2xl border border-[#E5E7EB] p-5"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6] mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                  <CalendarClock className="w-5 h-5 text-[#0EA5A4]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1F2937]">Upcoming Visit</h3>
                  <p className="text-[11px] text-[#9CA3AF]">Next scheduled provider check</p>
                </div>
              </div>
              <button onClick={() => onNavigate('appointments')}
                className="text-xs font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer">
                <span>All Visits</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            {nextAppointment ? (
              <div className="p-4 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] space-y-2.5">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-[#1F2937]">{nextAppointment.title}</h4>
                    <p className="text-xs text-[#0F766E] font-semibold">{nextAppointment.doctorName}</p>
                    {nextAppointment.specialty && (
                      <p className="text-[11px] text-[#6B7280]">{nextAppointment.specialty}</p>
                    )}
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">Confirmed</span>
                </div>
                <div className="text-xs text-[#6B7280] space-y-1 pt-1 border-t border-[#99F6E4]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#0EA5A4]" />
                    <span className="font-medium text-[#1F2937]">
                      {new Date(`${nextAppointment.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}{' '}
                      at {nextAppointment.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#9CA3AF] pl-5">{nextAppointment.location}</p>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-[#9CA3AF] bg-[#F9FAFB] rounded-xl border border-[#F3F4F6]">
                No upcoming appointments.
              </div>
            )}
          </div>

          {/* Privacy Callout */}
          <div
            className="bg-[#F0FDFA] rounded-2xl border border-[#99F6E4] p-4 text-xs space-y-2"
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center gap-2 font-bold text-[#1F2937]">
              <ShieldCheck className="w-4 h-4 text-[#0EA5A4]" />
              <span>Preventive Healthcare Integrity</span>
            </div>
            <p className="text-[11px] text-[#6B7280] leading-relaxed">
              MedTwin AI does not generate fake vital signs, make diagnostic claims, or alter prescribed medication dosages. All data is yours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
