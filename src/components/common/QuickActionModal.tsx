import React, { useState } from 'react';
import {
  Pill,
  Droplets,
  Utensils,
  CalendarClock,
  FolderHeart,
  Check,
} from 'lucide-react';
import { Modal } from './Modal';
import { useHealthData } from '../../context/HealthDataContext';
import { getTodayDateStr } from '../../lib/demoData';
import type { MealCategory, RecordCategory } from '../../types';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'menu' | 'medicine' | 'water' | 'meal' | 'appointment' | 'record';
}

export const QuickActionModal: React.FC<QuickActionModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'menu',
}) => {
  const [activeTab, setActiveTab] = useState<'menu' | 'medicine' | 'water' | 'meal' | 'appointment' | 'record'>(
    initialTab
  );

  const {
    addMedicine,
    logWater,
    addMeal,
    addAppointment,
    addMedicalRecord,
    hydrationSettings,
  } = useHealthData();

  // Reset tab on close
  const handleClose = () => {
    setActiveTab('menu');
    onClose();
  };

  // Medicine Form State
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medTime, setMedTime] = useState('08:00 AM');
  const [medFreq, setMedFreq] = useState('Once daily');
  const [medTimingRule, setMedTimingRule] = useState<'After food' | 'Before food' | 'With water' | 'At bedtime'>('After food');
  const [medNotes, setMedNotes] = useState('');

  // Water Form State
  const [waterAmount, setWaterAmount] = useState<number>(hydrationSettings.glassSizeMl || 250);
  const [waterNotes, setWaterNotes] = useState('');

  // Meal Form State
  const [mealCategory, setMealCategory] = useState<MealCategory>('Breakfast');
  const [mealName, setMealName] = useState('');
  const [mealTime, setMealTime] = useState('08:30 AM');
  const [mealCompleted, setMealCompleted] = useState(true);
  const [mealNotes, setMealNotes] = useState('');

  // Appointment Form State
  const [aptDoctor, setAptDoctor] = useState('');
  const [aptSpecialty, setAptSpecialty] = useState('');
  const [aptTitle, setAptTitle] = useState('');
  const [aptDate, setAptDate] = useState(getTodayDateStr());
  const [aptTime, setAptTime] = useState('10:00 AM');
  const [aptLocation, setAptLocation] = useState('');
  const [aptNotes, setAptNotes] = useState('');

  // Record Form State
  const [recName, setRecName] = useState('');
  const [recCategory, setRecCategory] = useState<RecordCategory>('Lab reports');
  const [recNotes, setRecNotes] = useState('');

  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const showSuccess = (msg: string) => {
    setSuccessNotice(msg);
    setTimeout(() => {
      setSuccessNotice(null);
      handleClose();
    }, 1200);
  };

  // Handlers
  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName.trim() || !medDosage.trim()) return;
    addMedicine({
      name: medName.trim(),
      dosage: medDosage.trim(),
      time: medTime,
      frequency: medFreq,
      startDate: getTodayDateStr(),
      timingRule: medTimingRule,
      notes: medNotes.trim() || undefined,
    });
    setMedName('');
    setMedDosage('');
    setMedNotes('');
    showSuccess('Medicine added to schedule!');
  };

  const handleLogWater = (e: React.FormEvent) => {
    e.preventDefault();
    if (waterAmount <= 0) return;
    logWater(waterAmount, waterNotes.trim() || undefined);
    setWaterNotes('');
    showSuccess(`Logged ${waterAmount} ml of water!`);
  };

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;
    addMeal({
      mealType: mealCategory,
      name: mealName.trim(),
      time: mealTime,
      date: getTodayDateStr(),
      completed: mealCompleted,
      notes: mealNotes.trim() || undefined,
    });
    setMealName('');
    setMealNotes('');
    showSuccess(`${mealCategory} entry recorded!`);
  };

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aptDoctor.trim() || !aptTitle.trim()) return;
    addAppointment({
      doctorName: aptDoctor.trim(),
      specialty: aptSpecialty.trim() || undefined,
      title: aptTitle.trim(),
      date: aptDate,
      time: aptTime,
      location: aptLocation.trim() || 'Online Consultation',
      notes: aptNotes.trim() || undefined,
      status: 'Upcoming',
      reminderEnabled: true,
      reminderLeadHours: 24,
    });
    setAptDoctor('');
    setAptTitle('');
    setAptLocation('');
    setAptNotes('');
    showSuccess('Appointment scheduled!');
  };

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recName.trim()) return;
    addMedicalRecord({
      fileName: recName.endsWith('.pdf') ? recName.trim() : `${recName.trim()}.pdf`,
      fileType: 'PDF',
      category: recCategory,
      uploadDate: getTodayDateStr(),
      fileSize: '1.2 MB',
      notes: recNotes.trim() || 'Uploaded via Quick Health Log',
      isSampleRecord: false,
    });
    setRecName('');
    setRecNotes('');
    showSuccess('Medical record saved!');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        activeTab === 'menu'
          ? 'Quick Health Action'
          : activeTab === 'medicine'
          ? 'Add Medicine'
          : activeTab === 'water'
          ? 'Log Hydration'
          : activeTab === 'meal'
          ? 'Add Meal / Routine'
          : activeTab === 'appointment'
          ? 'Add Appointment'
          : 'Upload Medical Record'
      }
      subtitle="Log your preventive routine in one step"
      maxWidth="max-w-lg"
    >
      {successNotice ? (
        <div className="py-12 flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
            <Check className="w-8 h-8" />
          </div>
          <h4 className="text-base font-bold text-slate-900">{successNotice}</h4>
          <p className="text-xs text-slate-500 mt-1">Health timeline updated automatically.</p>
        </div>
      ) : activeTab === 'menu' ? (
        <div className="space-y-2.5">
          <p className="text-xs text-slate-500 mb-3">
            Choose what you would like to log right now:
          </p>

          <button
            onClick={() => setActiveTab('medicine')}
            className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Add Medicine</h4>
              <p className="text-xs text-slate-500">Record a supplement or prescribed medication schedule</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('water')}
            className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Log Water</h4>
              <p className="text-xs text-slate-500">Add a glass or bottle towards your daily goal</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('meal')}
            className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Add Meal / Routine</h4>
              <p className="text-xs text-slate-500">Track Breakfast, Lunch, Dinner, or healthy snacks</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('appointment')}
            className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white flex items-center justify-center transition-colors">
              <CalendarClock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Add Appointment</h4>
              <p className="text-xs text-slate-500">Schedule upcoming clinic visits or checkups</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('record')}
            className="w-full flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
              <FolderHeart className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Upload Record</h4>
              <p className="text-xs text-slate-500">Store lab tests, prescriptions, and health documents</p>
            </div>
          </button>
        </div>
      ) : activeTab === 'medicine' ? (
        <form onSubmit={handleAddMedicine} className="space-y-3.5">
          <div className="bg-sky-50 p-2.5 rounded-xl text-xs text-sky-800 border border-sky-200/60">
            <strong>Safety Note:</strong> MedTwin AI logs your personal schedule. It does not recommend medication or alter clinical dosages.
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Medicine / Supplement Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Vitamin C, Magnesium Glycinate"
              value={medName}
              onChange={e => setMedName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Dosage *</label>
              <input
                type="text"
                required
                placeholder="e.g., 500mg, 1 tablet"
                value={medDosage}
                onChange={e => setMedDosage(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Time</label>
              <input
                type="text"
                placeholder="e.g., 08:30 AM"
                value={medTime}
                onChange={e => setMedTime(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Frequency</label>
              <select
                value={medFreq}
                onChange={e => setMedFreq(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="As needed">As needed</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Timing Rule</label>
              <select
                value={medTimingRule}
                onChange={e => setMedTimingRule(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              >
                <option value="After food">After food</option>
                <option value="Before food">Before food</option>
                <option value="With water">With water</option>
                <option value="At bedtime">At bedtime</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Optional Notes</label>
            <input
              type="text"
              placeholder="e.g., Take with a full glass of water"
              value={medNotes}
              onChange={e => setMedNotes(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Back to menu
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:from-sky-700 hover:to-teal-700 cursor-pointer"
            >
              Save Medicine
            </button>
          </div>
        </form>
      ) : activeTab === 'water' ? (
        <form onSubmit={handleLogWater} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">Quick Log Presets</label>
            <div className="grid grid-cols-4 gap-2">
              {[250, 350, 500, 750].map(amount => (
                <button
                  type="button"
                  key={amount}
                  onClick={() => setWaterAmount(amount)}
                  className={`py-2 text-center rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    waterAmount === amount
                      ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-2xs'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  +{amount} ml
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Custom Amount (ml)</label>
            <input
              type="number"
              min="50"
              max="2000"
              step="50"
              value={waterAmount}
              onChange={e => setWaterAmount(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Post-workout hydration, Herbal tea"
              value={waterNotes}
              onChange={e => setWaterNotes(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Back to menu
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:from-sky-700 hover:to-teal-700 cursor-pointer"
            >
              Log Water ({waterAmount} ml)
            </button>
          </div>
        </form>
      ) : activeTab === 'meal' ? (
        <form onSubmit={handleAddMeal} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Meal Category</label>
            <div className="grid grid-cols-4 gap-2">
              {(['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as MealCategory[]).map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setMealCategory(cat)}
                  className={`py-1.5 text-center rounded-xl border text-xs font-bold cursor-pointer ${
                    mealCategory === cat
                      ? 'border-teal-500 bg-teal-50 text-teal-800'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Meal / Item Description *</label>
            <input
              type="text"
              required
              placeholder="e.g., Avocado toast with boiled egg, Steamed lentils"
              value={mealName}
              onChange={e => setMealName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Time</label>
              <input
                type="text"
                value={mealTime}
                onChange={e => setMealTime(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="mealCompleted"
                checked={mealCompleted}
                onChange={e => setMealCompleted(e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded border-slate-300 focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="mealCompleted" className="text-xs font-semibold text-slate-700 cursor-pointer">
                Mark as consumed
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Felt energized, drank a full glass of water"
              value={mealNotes}
              onChange={e => setMealNotes(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Back to menu
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:from-sky-700 hover:to-teal-700 cursor-pointer"
            >
              Save Meal
            </button>
          </div>
        </form>
      ) : activeTab === 'appointment' ? (
        <form onSubmit={handleAddAppointment} className="space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor / Provider Name *</label>
              <input
                type="text"
                required
                placeholder="e.g., Dr. Angela Brooks"
                value={aptDoctor}
                onChange={e => setAptDoctor(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Specialty</label>
              <input
                type="text"
                placeholder="e.g., General Wellness, Dermatology"
                value={aptSpecialty}
                onChange={e => setAptSpecialty(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Appointment Purpose / Title *</label>
            <input
              type="text"
              required
              placeholder="e.g., Bi-Annual Routine Preventive Review"
              value={aptTitle}
              onChange={e => setAptTitle(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                required
                value={aptDate}
                onChange={e => setAptDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Time</label>
              <input
                type="text"
                value={aptTime}
                onChange={e => setAptTime(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Clinic</label>
            <input
              type="text"
              placeholder="e.g., Student Health Center, Rm 104"
              value={aptLocation}
              onChange={e => setAptLocation(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Back to menu
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:from-sky-700 hover:to-teal-700 cursor-pointer"
            >
              Save Appointment
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleAddRecord} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Document Title / File Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Annual_Blood_Chemistry_Summary.pdf"
              value={recName}
              onChange={e => setRecName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
            <select
              value={recCategory}
              onChange={e => setRecCategory(e.target.value as RecordCategory)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            >
              <option value="Lab reports">Lab reports</option>
              <option value="Prescriptions">Prescriptions</option>
              <option value="Medical documents">Medical documents</option>
              <option value="Other health files">Other health files</option>
            </select>
          </div>

          <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center bg-slate-50/50">
            <FolderHeart className="w-8 h-8 text-sky-500 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-slate-700">Prototype File Attachment</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Secure client storage simulator. Real PDFs/images can be attached or simulated.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Notes / Physician Comments</label>
            <input
              type="text"
              placeholder="e.g., Standard routine values within normal range"
              value={recNotes}
              onChange={e => setRecNotes(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setActiveTab('menu')}
              className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
            >
              ← Back to menu
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-sky-600 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:from-sky-700 hover:to-teal-700 cursor-pointer"
            >
              Save Record
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
