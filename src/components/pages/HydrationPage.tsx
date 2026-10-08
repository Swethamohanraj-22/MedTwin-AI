import React, { useState } from 'react';
import {
  Droplets,
  Plus,
  Trash2,
  Sliders,
  Clock,
  CupSoda,
  CheckCircle,
  ShieldCheck,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { getTodayDateStr } from '../../lib/demoData';

export const HydrationPage: React.FC = () => {
  const {
    hydrationSettings,
    hydrationLogs,
    logWater,
    updateHydrationSettings,
    deleteHydrationLog,
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayWaterPercentage,
  } = useHealthData();

  const todayStr = getTodayDateStr();
  const todayLogs = hydrationLogs
    .filter(log => log.date === todayStr)
    .sort((a, b) => (b.timestamp || '').localeCompare(a.timestamp || ''));

  // Edit Goal Modal State
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [customGoal, setCustomGoal] = useState<number>(hydrationSettings.dailyGoalMl || 2500);
  const [customGlassSize, setCustomGlassSize] = useState<number>(hydrationSettings.glassSizeMl || 250);

  // Custom Drink Input State
  const [manualAmount, setManualAmount] = useState<number>(250);
  const [manualNote, setManualNote] = useState('');

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (customGoal > 0) {
      updateHydrationSettings({
        dailyGoalMl: customGoal,
        glassSizeMl: customGlassSize,
      });
      setIsGoalModalOpen(false);
    }
  };

  const handleManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualAmount <= 0) return;
    logWater(manualAmount, manualNote.trim() || undefined);
    setManualNote('');
  };

  const quickPresets = [
    { label: '1 Glass', amount: hydrationSettings.glassSizeMl || 250 },
    { label: 'Travel Mug', amount: 350 },
    { label: 'Water Bottle', amount: 500 },
    { label: 'Large Flask', amount: 750 },
  ];

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div
        className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <ShieldCheck className="w-5 h-5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">User-Defined Goal:</strong> Hydration needs vary widely based on your personal climate, activity levels, and daily habits. MedTwin AI allows you to set and customize your personal target freely and does not prescribe medical fluid requirements.
        </div>
      </div>

      {/* Page Title & Customize Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <Droplets className="w-5 h-5 text-[#0EA5A4]" />
            <span>Hydration Tracker</span>
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Log water intake throughout the day and build regular hydration habits.
          </p>
        </div>

        <button
          onClick={() => {
            setCustomGoal(hydrationSettings.dailyGoalMl);
            setCustomGlassSize(hydrationSettings.glassSizeMl);
            setIsGoalModalOpen(true);
          }}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4] rounded-xl text-sm font-semibold transition-all cursor-pointer"
        >
          <Sliders className="w-4 h-4" />
          <span>Customize Goal</span>
        </button>
      </div>

      {/* Hydration Stats & Progress Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Big Progress Visual */}
        <div
          className="lg:col-span-2 bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-6 transition-all duration-200"
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#1F2937]">Today's Progress</h2>
              <p className="text-xs text-[#6B7280] mt-0.5">Total water logged on {todayStr}</p>
            </div>
            <span className="bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] rounded-full px-2.5 py-0.5 text-xs font-medium">
              {todayWaterPercentage}% of goal
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#F0FDFA] border border-[#99F6E4]">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-[#1F2937] tracking-tight">
                {todayWaterTotalMl}{' '}
                <span className="text-lg font-normal text-[#6B7280]">/ {todayWaterGoalMl} ml</span>
              </div>
              <p className="text-xs text-[#0F766E] font-medium mt-1">
                {todayWaterTotalMl >= todayWaterGoalMl ? (
                  <span className="text-[#15803D] font-bold flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 inline" /> Goal achieved for today! Great job staying hydrated.
                  </span>
                ) : (
                  `${Math.max(0, todayWaterGoalMl - todayWaterTotalMl)} ml remaining to reach your goal`
                )}
              </p>
            </div>

            <div className="text-right">
              <span className="text-2xl font-bold text-[#1F2937]">
                {Math.round(todayWaterTotalMl / (hydrationSettings.glassSizeMl || 250))}
              </span>
              <span className="text-xs text-[#6B7280] block">glasses (~{hydrationSettings.glassSizeMl}ml each)</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="w-full bg-[#F3F4F6] rounded-full h-4 p-0.5 overflow-hidden border border-[#E5E7EB]">
              <div
                className="bg-[#0EA5A4] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(todayWaterPercentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#9CA3AF] px-1 font-medium">
              <span>0 ml</span>
              <span>Halfway ({Math.round(todayWaterGoalMl / 2)} ml)</span>
              <span>Goal ({todayWaterGoalMl} ml)</span>
            </div>
          </div>

          {/* Quick Intake Presets */}
          <div className="pt-2 border-t border-[#F3F4F6]">
            <span className="text-xs font-bold text-[#1F2937] block mb-2.5">
              Quick Log Intake:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {quickPresets.map(preset => (
                <button
                  key={preset.label}
                  onClick={() => logWater(preset.amount, preset.label)}
                  className="p-3 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] hover:bg-[#CCFBF1] hover:border-[#0EA5A4] text-[#0F766E] transition-all text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <CupSoda className="w-4 h-4 text-[#0EA5A4] group-hover:scale-110 transition-transform" />
                    <Plus className="w-3.5 h-3.5 text-[#0EA5A4]" />
                  </div>
                  <div className="text-xs font-bold">{preset.label}</div>
                  <div className="text-[11px] text-[#0EA5A4]">+{preset.amount} ml</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Custom Amount Form */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-4 transition-all duration-200"
          style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="mb-5">
            <h3 className="text-base font-bold text-[#1F2937]">Custom Intake Log</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Record a specific bottle or drink size</p>
          </div>

          <form onSubmit={handleManualLog} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Volume (ml) *</label>
              <input
                type="number"
                min="50"
                max="2500"
                step="25"
                required
                value={manualAmount}
                onChange={e => setManualAmount(Number(e.target.value))}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes / Description (Optional)</label>
              <input
                type="text"
                placeholder="e.g., Post-study session, electrolyte water"
                value={manualNote}
                onChange={e => setManualNote(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Add {manualAmount} ml
            </button>
          </form>

          <div className="bg-[#F9FAFB] p-3 rounded-xl border border-[#F3F4F6] text-[11px] text-[#6B7280] space-y-1">
            <p className="font-semibold text-[#1F2937]">Healthy Hydration Tip:</p>
            <p>Sipping water consistently throughout the day promotes steadier hydration than drinking large quantities all at once.</p>
          </div>
        </div>
      </div>

      {/* Today's Hydration Entries Table */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-5 transition-all duration-200"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">Today's Hydration Log Entries</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Detailed list of each recorded water intake</p>
          </div>
          <span className="bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] rounded-full px-2.5 py-0.5 text-xs font-medium">
            {todayLogs.length} entries
          </span>
        </div>

        {todayLogs.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Droplets className="w-8 h-8 text-[#0EA5A4]" />
            </div>
            <h3 className="text-sm font-semibold text-[#1F2937] mb-1">No water logged yet</h3>
            <p className="text-xs text-[#6B7280]">Use the buttons above to log your first drink!</p>
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6]">
            {todayLogs.map(item => (
              <div
                key={item.id}
                className="py-3 flex items-center justify-between gap-4 hover:bg-[#F9FAFB] px-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center flex-shrink-0">
                    <Droplets className="w-4 h-4 text-[#0EA5A4]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1F2937]">+{item.amountMl} ml</span>
                      {item.notes && (
                        <span className="text-xs text-[#6B7280] font-medium">({item.notes})</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#9CA3AF] mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span>{item.time}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm('Delete this hydration log entry?')) {
                      deleteHydrationLog(item.id);
                    }
                  }}
                  className="p-1.5 text-[#9CA3AF] hover:text-[#9F1239] hover:bg-[#FFF1F2] rounded-lg transition-colors cursor-pointer"
                  title="Delete entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Customize Goal Modal */}
      <Modal
        isOpen={isGoalModalOpen}
        onClose={() => setIsGoalModalOpen(false)}
        title="Customize Daily Water Goal"
        subtitle="Set your personal daily hydration target"
      >
        <form onSubmit={handleSaveGoal} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">
              Daily Goal (ml) *
            </label>
            <input
              type="number"
              min="500"
              max="6000"
              step="100"
              required
              value={customGoal}
              onChange={e => setCustomGoal(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
            <p className="text-[11px] text-[#9CA3AF] mt-1">
              Common self-targets: 2000 ml, 2500 ml, or 3000 ml depending on daily activity.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">
              Standard Glass Size (ml)
            </label>
            <input
              type="number"
              min="100"
              max="500"
              step="25"
              required
              value={customGlassSize}
              onChange={e => setCustomGlassSize(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsGoalModalOpen(false)}
              className="bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4] rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Save Target
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
