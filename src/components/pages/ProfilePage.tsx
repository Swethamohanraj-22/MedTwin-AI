import React, { useState } from 'react';
import {
  UserCog,
  User,
  Bell,
  HeartPulse,
  RotateCcw,
  LogOut,
  Save,
  CheckCircle2,
  Database,
  Shield,
  Stethoscope,
  Pill,
  Plus,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';
import { isSupabaseConfigured } from '../../lib/supabase';

export const ProfilePage: React.FC = () => {
  const { user, updateProfile, logout } = useAuth();
  const { resetToDemoData } = useHealthData();

  // Basic info
  const [fullName, setFullName] = useState(user?.fullName || 'Alex Rivera');
  const [email] = useState(user?.email || 'alex.rivera@example.com');
  const [dob, setDob] = useState(user?.dob || '2002-05-14');
  const [age, setAge] = useState(user?.age || 24);
  const [gender, setGender] = useState(user?.gender || 'Non-binary');
  const [bloodGroup, setBloodGroup] = useState(user?.bloodGroup || 'O+');

  // Emergency contact
  const [emergencyName, setEmergencyName] = useState(user?.emergencyContactName || 'Elena Rivera');
  const [emergencyPhone, setEmergencyPhone] = useState(user?.emergencyContactPhone || '+1 (555) 234-8901');
  const [emergencyRelation, setEmergencyRelation] = useState(user?.emergencyContactRelation || 'Parent');

  // Allergies
  const [allergies, setAllergies] = useState<string[]>(user?.allergies || ['Penicillin (mild rash)']);
  const [newAllergy, setNewAllergy] = useState('');

  // Existing conditions
  const [existingConditions, setExistingConditions] = useState<string[]>(
    user?.existingConditions || ['Seasonal Allergic Rhinitis']
  );
  const [newCondition, setNewCondition] = useState('');

  // Current meds summary & optional info
  const [currentMedsSummary, setCurrentMedsSummary] = useState(
    user?.currentMedicationsSummary || 'Vitamin D3 (daily), Omega-3, Cetirizine as needed'
  );
  const [optionalHealthNotes, setOptionalHealthNotes] = useState(
    user?.optionalHealthNotes || 'Prefers early morning appointments. Mild blue light sensitivity during evening study sessions.'
  );

  // Notifications
  const [notifications, setNotifications] = useState(
    user?.notificationPreferences || {
      medicineAlerts: true,
      hydrationPings: true,
      mealReminders: true,
      appointmentAlerts: true,
      caregiverAlerts: true,
      weeklyEmailDigest: false,
    }
  );

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleAddAllergy = () => {
    if (newAllergy.trim() && !allergies.includes(newAllergy.trim())) {
      setAllergies([...allergies, newAllergy.trim()]);
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (item: string) => {
    setAllergies(allergies.filter(a => a !== item));
  };

  const handleAddCondition = () => {
    if (newCondition.trim() && !existingConditions.includes(newCondition.trim())) {
      setExistingConditions([...existingConditions, newCondition.trim()]);
      setNewCondition('');
    }
  };

  const handleRemoveCondition = (item: string) => {
    setExistingConditions(existingConditions.filter(c => c !== item));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await updateProfile({
        fullName,
        dob,
        age: Number(age),
        gender,
        bloodGroup,
        emergencyContactName: emergencyName,
        emergencyContactPhone: emergencyPhone,
        emergencyContactRelation: emergencyRelation,
        allergies,
        existingConditions,
        currentMedicationsSummary: currentMedsSummary,
        optionalHealthNotes,
        notificationPreferences: notifications,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass =
    'w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors';

  return (
    <div className="space-y-5 max-w-4xl pb-10">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            {/* Teal Avatar with initials */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #0EA5A4 0%, #0D9488 100%)' }}
            >
              {(user?.fullName || 'AR').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#1F2937]">Personal Health Profile & Settings</h1>
              <p className="text-sm text-[#6B7280] mt-0.5">
                Manage your medical profile, emergency contacts, conditions, and alerts.
              </p>
            </div>
          </div>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Profile updated successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* 1. Personal Demographics */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6] mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <User className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Personal Demographics</h2>
              <p className="text-xs text-[#9CA3AF]">Basic identity and health identifiers</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Full Legal Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Account Email</label>
              <input
                type="email"
                disabled
                value={email}
                className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm text-[#9CA3AF] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={e => setDob(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Gender</label>
              <select
                value={gender}
                onChange={e => setGender(e.target.value)}
                className={inputClass}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Age</label>
              <input
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={e => setBloodGroup(e.target.value)}
                className={inputClass}
              >
                <option value="O+">O positive (O+)</option>
                <option value="O-">O negative (O-)</option>
                <option value="A+">A positive (A+)</option>
                <option value="A-">A negative (A-)</option>
                <option value="B+">B positive (B+)</option>
                <option value="B-">B negative (B-)</option>
                <option value="AB+">AB positive (AB+)</option>
                <option value="AB-">AB negative (AB-)</option>
                <option value="Unspecified">Unspecified</option>
              </select>
            </div>
          </div>
        </div>

        {/* 2. Emergency Contact */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6] mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1F2] flex items-center justify-center">
              <HeartPulse className="w-4 h-4 text-[#9F1239]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Emergency Contact</h2>
              <p className="text-xs text-[#9CA3AF]">Designated contact for urgent medical situations</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Contact Name *</label>
              <input
                type="text"
                required
                placeholder="e.g., Elena Rivera"
                value={emergencyName}
                onChange={e => setEmergencyName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Relationship</label>
              <input
                type="text"
                placeholder="e.g., Parent, Spouse, Sibling"
                value={emergencyRelation}
                onChange={e => setEmergencyRelation(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g., +1 (555) 234-8901"
                value={emergencyPhone}
                onChange={e => setEmergencyPhone(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* 3. Health Conditions & Known Allergies */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm space-y-5"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Stethoscope className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Health Conditions & Known Allergies</h2>
              <p className="text-xs text-[#9CA3AF]">Key clinical context for preventive monitoring</p>
            </div>
          </div>

          {/* Allergies */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide">
              Known Drug & Environmental Allergies
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {allergies.map(item => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#FFF1F2] text-[#9F1239] border border-[#FECDD3]"
                >
                  <Shield className="w-3 h-3" />
                  {item}
                  <button
                    type="button"
                    onClick={() => handleRemoveAllergy(item)}
                    className="p-0.5 hover:bg-[#FECDD3]/50 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {allergies.length === 0 && (
                <span className="text-xs text-[#9CA3AF] italic">No allergies recorded.</span>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add allergy (e.g., Latex, Sulfa, Peanuts)"
                value={newAllergy}
                onChange={e => setNewAllergy(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddAllergy();
                  }
                }}
                className="flex-1 px-3 py-2 bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
              <button
                type="button"
                onClick={handleAddAllergy}
                className="px-3 py-2 bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4] rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 inline mr-1" />Add
              </button>
            </div>
          </div>

          <div className="border-t border-[#F3F4F6]" />

          {/* Existing Conditions */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide">
              Existing / Chronic Health Conditions
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {existingConditions.map(cond => (
                <span
                  key={cond}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]"
                >
                  <Stethoscope className="w-3 h-3" />
                  {cond}
                  <button
                    type="button"
                    onClick={() => handleRemoveCondition(cond)}
                    className="p-0.5 hover:bg-[#99F6E4]/50 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {existingConditions.length === 0 && (
                <span className="text-xs text-[#9CA3AF] italic">No existing conditions recorded.</span>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add condition (e.g., Asthma, Migraine, Hypertension)"
                value={newCondition}
                onChange={e => setNewCondition(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCondition();
                  }
                }}
                className="flex-1 px-3 py-2 bg-white border border-[#E5E7EB] rounded-xl text-xs text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
              <button
                type="button"
                onClick={handleAddCondition}
                className="px-3 py-2 bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4] rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 inline mr-1" />Add
              </button>
            </div>
          </div>
        </div>

        {/* 4. Current Medications & Optional Notes */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm space-y-4"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Pill className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Current Medications & Clinical Directives</h2>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">
              Active Prescriptions & Over-the-Counter Supplements Summary
            </label>
            <input
              type="text"
              placeholder="e.g., Vitamin D3 (1000 IU), Omega-3 500mg, Cetirizine 10mg as needed"
              value={currentMedsSummary}
              onChange={e => setCurrentMedsSummary(e.target.value)}
              className={inputClass}
            />
            <p className="text-xs text-[#9CA3AF] mt-1.5">
              For complete daily dose logging and schedules, refer to the My Medicines section.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">
              Optional Health Information / Care Preferences
            </label>
            <textarea
              rows={3}
              placeholder="e.g., Sensitive to bright fluorescent lights; prefer phone consultation follow-ups."
              value={optionalHealthNotes}
              onChange={e => setOptionalHealthNotes(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors resize-none"
            />
          </div>
        </div>

        {/* 5. Notification Settings */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm space-y-4"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Bell className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Alert Preferences</h2>
              <p className="text-xs text-[#9CA3AF]">Configure your notification settings</p>
            </div>
          </div>

          <div className="space-y-2">
            {[
              {
                key: 'medicineAlerts' as const,
                title: 'Medication Reminders',
                desc: 'Alerts when scheduled supplements or pills are due',
              },
              {
                key: 'hydrationPings' as const,
                title: 'Hydration Check-ins',
                desc: 'Periodic notifications to keep daily fluid intake consistent',
              },
              {
                key: 'appointmentAlerts' as const,
                title: 'Appointment Alerts',
                desc: '24-hour advance notice for upcoming medical visits',
              },
              {
                key: 'caregiverAlerts' as const,
                title: 'Caregiver Alerts',
                desc: 'Notify authorized caregivers when vital medication logs are recorded',
              },
              {
                key: 'weeklyEmailDigest' as const,
                title: 'Weekly Routine Digest',
                desc: 'Summary of habit consistency and routine completion metrics',
              },
            ].map(item => (
              <label
                key={item.key}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F9FAFB] border border-[#F3F4F6] transition-colors cursor-pointer"
              >
                <div>
                  <h4 className="text-xs font-semibold text-[#1F2937]">{item.title}</h4>
                  <p className="text-xs text-[#6B7280] mt-0.5">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={e =>
                    setNotifications(prev => ({
                      ...prev,
                      [item.key]: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 text-[#0EA5A4] rounded border-[#E5E7EB] focus:ring-[#0EA5A4] cursor-pointer"
                />
              </label>
            ))}
          </div>
        </div>

        {/* 6. Database & Security */}
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-sm space-y-4"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Database className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#1F2937]">Database & Security Architecture</h2>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full ${isSupabaseConfigured ? 'bg-[#15803D]' : 'bg-[#0EA5A4]'}`} />
              <div>
                <h4 className="text-xs font-semibold text-[#1F2937]">
                  {isSupabaseConfigured ? 'Supabase Backend Connected (PostgreSQL)' : 'Local Encrypted Isolation Mode'}
                </h4>
                <p className="text-xs text-[#6B7280]">
                  {isSupabaseConfigured
                    ? 'PostgreSQL tables with active Row Level Security (RLS) enforcement'
                    : 'Personal health data stored securely under isolated user session keys'}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
              {isSupabaseConfigured ? 'Cloud RLS' : 'Local Isolated'}
            </span>
          </div>

          {user?.isDemoUser && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                <p className="text-xs font-semibold text-[#1F2937]">Reset Demo Data</p>
                <p className="text-xs text-[#6B7280]">
                  Restores the standard college student demo dataset (Alex Rivera)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Reset demo records back to the initial sample dataset?')) {
                    resetToDemoData();
                    alert('Demo data restored successfully!');
                  }
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5E7EB] hover:border-[#0EA5A4] text-[#6B7280] hover:text-[#0F766E] text-xs font-semibold bg-white hover:bg-[#F0FDFA] transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Dataset</span>
              </button>
            </div>
          )}
        </div>

        {/* Submit & Logout */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#9F1239] border border-[#FECDD3] rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] disabled:opacity-50 text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Saving Profile...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
