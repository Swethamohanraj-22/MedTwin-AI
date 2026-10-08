import React from 'react';
import {
  Phone,
  ShieldAlert,
  Heart,
  AlertTriangle,
  User,
  Pill,
  Droplets,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';

export const EmergencyPage: React.FC = () => {
  const { user } = useAuth();
  const { medicines } = useHealthData();

  return (
    <div className="space-y-5 max-w-3xl">
      {/* Page Title */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#1F2937]">Emergency & Safety</h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Quick access to emergency contacts, critical health data, and safety resources.
        </p>
      </div>

      {/* Emergency Banner */}
      <div className="bg-[#FFF1F2] border border-[#FECDD3] rounded-2xl p-5 flex items-start gap-3"
           style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 mt-0.5"
             style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <ShieldAlert className="w-5 h-5 text-[#9F1239]" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#9F1239] mb-1">Medical Emergency Notice</h2>
          <p className="text-xs text-[#9F1239]/80 leading-relaxed">
            If you or someone near you is experiencing a medical emergency,{' '}
            <strong>call emergency services immediately (911 or your local emergency number)</strong>.
            MedTwin AI is a preventive wellness tool and does not provide emergency medical care.
          </p>
        </div>
      </div>

      {/* Emergency CTA Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="tel:911"
          className="flex items-center gap-4 p-5 bg-[#9F1239] hover:bg-[#881337] text-white rounded-2xl cursor-pointer transition-all hover:-translate-y-0.5"
          style={{ boxShadow: '0 8px 24px rgba(159,18,57,0.25), 0 4px 8px rgba(159,18,57,0.15)' }}
        >
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-0.5">Emergency Services</div>
            <div className="text-2xl font-black">Call 911</div>
            <div className="text-xs text-white/70 mt-0.5">Tap to dial emergency services</div>
          </div>
        </a>

        {user?.emergencyContactPhone && (
          <a
            href={`tel:${user.emergencyContactPhone}`}
            className="flex items-center gap-4 p-5 bg-[#92400E] hover:bg-[#78350F] text-white rounded-2xl cursor-pointer transition-all hover:-translate-y-0.5"
            style={{ boxShadow: '0 8px 24px rgba(146,64,14,0.25), 0 4px 8px rgba(146,64,14,0.15)' }}
          >
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-0.5">Emergency Contact</div>
              <div className="text-sm font-black">{user.emergencyContactName || 'Emergency Contact'}</div>
              <div className="text-xs text-white/70 mt-0.5">{user.emergencyContactPhone}</div>
            </div>
          </a>
        )}
      </div>

      {/* Health Information Card */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-4"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
          <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
            <User className="w-4 h-4 text-[#0EA5A4]" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#1F2937]">Your Health Information</h3>
            <p className="text-xs text-[#9CA3AF]">Sourced from your profile</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Full Name */}
          <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-1">
            <span className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide block">Full Name</span>
            <div className="text-sm font-semibold text-[#1F2937]">{user?.fullName || 'Not set'}</div>
          </div>

          {/* Blood Group */}
          <div className="p-3 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] space-y-1">
            <span className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide block">Blood Group</span>
            <div className="text-sm font-semibold text-[#1F2937] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#9F1239]" />
              {user?.bloodGroup || 'Not provided'}
            </div>
          </div>

          {/* Allergies */}
          <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] space-y-1">
            <span className="text-xs font-semibold text-[#9F1239] uppercase tracking-wide flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Allergies
            </span>
            <div className="text-sm font-semibold text-[#1F2937]">
              {user?.allergies && user.allergies.length > 0
                ? user.allergies.join(', ')
                : 'None recorded'}
            </div>
          </div>

          {/* Existing Conditions */}
          <div className="p-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] space-y-1">
            <span className="text-xs font-semibold text-[#92400E] uppercase tracking-wide block">Existing Conditions</span>
            <div className="text-sm font-semibold text-[#1F2937]">
              {user?.existingConditions && user.existingConditions.length > 0
                ? user.existingConditions.join(', ')
                : 'None recorded'}
            </div>
          </div>
        </div>
      </div>

      {/* Current Medications */}
      {medicines.length > 0 && (
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-4"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Pill className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1F2937]">Current Medications</h3>
              <p className="text-xs text-[#9CA3AF]">From My Medicines</p>
            </div>
          </div>

          <div className="space-y-2">
            {medicines.map(med => (
              <div
                key={med.id}
                className="p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-3"
              >
                <Pill className="w-3.5 h-3.5 text-[#0EA5A4] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#1F2937]">{med.name}</div>
                  <div className="text-xs text-[#6B7280]">{med.dosage} — {med.frequency} at {med.time}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#9CA3AF] flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 flex-shrink-0" />
            This is a log of medications you entered. Always consult your doctor or pharmacist for accurate medication information.
          </p>
        </div>
      )}

      {/* Emergency Contacts Card */}
      {(user?.emergencyContactName || user?.emergencyContactPhone) && (
        <div
          className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-4"
          style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-2 pb-3 border-b border-[#F3F4F6]">
            <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] flex items-center justify-center">
              <Phone className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#1F2937]">Emergency Contacts</h3>
              <p className="text-xs text-[#9CA3AF]">From your profile settings</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
            <div className="text-sm font-semibold text-[#1F2937]">{user?.emergencyContactName}</div>
            {user?.emergencyContactRelation && (
              <div className="text-xs text-[#6B7280] mt-0.5">{user.emergencyContactRelation}</div>
            )}
            {user?.emergencyContactPhone && (
              <a
                href={`tel:${user.emergencyContactPhone}`}
                className="inline-flex items-center gap-1.5 text-[#0EA5A4] font-semibold text-xs hover:text-[#0D9488] mt-2 hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                {user.emergencyContactPhone}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Hydration Reminder */}
      <div
        className="bg-[#F0FDFA] rounded-2xl border border-[#99F6E4] p-4 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
      >
        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0 mt-0.5"
             style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Droplets className="w-4 h-4 text-[#0EA5A4]" />
        </div>
        <div className="text-xs text-[#0F766E]">
          <strong className="block font-semibold mb-1">Stay Hydrated</strong>
          If you are unwell, staying hydrated is often recommended by healthcare professionals. Consult your doctor for guidance specific to your situation.
        </div>
      </div>
    </div>
  );
};
