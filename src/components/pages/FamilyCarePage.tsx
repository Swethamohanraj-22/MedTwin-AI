import React, { useState } from 'react';
import {
  Users,
  Plus,
  Mail,
  Lock,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { StatusBadge } from '../common/StatusBadge';
import type { FamilyMember, CaregiverPermissions } from '../../types';

export const FamilyCarePage: React.FC = () => {
  const {
    familyMembers,
    addFamilyMember,
    updateFamilyPermissions,
    revokeFamilyMember,
  } = useHealthData();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState<FamilyMember['relationship']>('Parent');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [permissions, setPermissions] = useState<CaregiverPermissions>({
    medicationReminders: true,
    appointmentInformation: true,
    hydrationStatus: false,
    selectedHealthRecords: false,
  });

  const openAddModal = () => {
    setEditingMember(null);
    setName('');
    setRelationship('Parent');
    setEmail('');
    setPhone('');
    setPermissions({
      medicationReminders: true,
      appointmentInformation: true,
      hydrationStatus: false,
      selectedHealthRecords: false,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (member: FamilyMember) => {
    setEditingMember(member);
    setName(member.name);
    setRelationship(member.relationship);
    setEmail(member.email);
    setPhone(member.phone || '');
    setPermissions(member.permissions);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    if (editingMember) {
      updateFamilyPermissions(editingMember.id, permissions);
    } else {
      addFamilyMember({
        name: name.trim(),
        relationship,
        email: email.trim(),
        phone: phone.trim() || undefined,
        status: 'Active',
        permissions,
      });
    }
    setIsModalOpen(false);
  };

  const inputClass =
    'w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors';

  return (
    <div className="space-y-5">
      {/* Privacy Notice */}
      <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-2xl p-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center flex-shrink-0 mt-0.5"
             style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
          <Lock className="w-4 h-4 text-[#0EA5A4]" />
        </div>
        <div className="text-xs text-[#0F766E] leading-relaxed">
          <strong className="font-semibold">Granular Caregiver Sharing:</strong> By default, health records are completely private. You choose specifically what each family member or caregiver can see. You can modify permissions or revoke access at any time.
        </div>
      </div>

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937]">Family Care & Caregivers</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Share routine updates and appointment notices with trusted caregivers and family.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Caregiver</span>
        </button>
      </div>

      {/* Members Grid */}
      {familyMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No caregivers added yet"
          description="Grant selective access to a parent, partner, or doctor to support your preventive routine."
          actionText="Add Family Member"
          onAction={openAddModal}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {familyMembers.map(member => {
            const isRevoked = member.status === 'Revoked';
            return (
              <div
                key={member.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between transition-all duration-200 ${
                  isRevoked
                    ? 'border-[#E5E7EB] opacity-60'
                    : 'border-[#E5E7EB] hover:border-[#99F6E4] hover:shadow-md hover:-translate-y-0.5'
                }`}
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] text-[#0EA5A4] font-bold flex items-center justify-center text-sm flex-shrink-0 border border-[#99F6E4]">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#1F2937]">{member.name}</h3>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB]">
                            {member.relationship}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mt-0.5">
                          <Mail className="w-3 h-3 text-[#9CA3AF]" />
                          <span className="truncate">{member.email}</span>
                        </div>
                      </div>
                    </div>

                    <StatusBadge status={member.status} />
                  </div>

                  {/* Active Permissions Badges */}
                  <div className="pt-2 border-t border-[#F3F4F6] space-y-1.5">
                    <span className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide block">
                      Active Permissions Granted:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.permissions.medicationReminders && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                          Medication Reminders
                        </span>
                      )}
                      {member.permissions.appointmentInformation && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                          Appointments
                        </span>
                      )}
                      {member.permissions.hydrationStatus && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                          Hydration Status
                        </span>
                      )}
                      {member.permissions.selectedHealthRecords && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                          Selected Records
                        </span>
                      )}
                      {!Object.values(member.permissions).some(Boolean) && (
                        <span className="text-xs text-[#9CA3AF] italic">No sharing permissions active</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F3F4F6]">
                  <span className="text-xs text-[#9CA3AF]">
                    Added: {member.joinedDate}
                  </span>

                  <div className="flex items-center gap-2">
                    {!isRevoked && (
                      <button
                        onClick={() => openEditModal(member)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#0F766E] bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] transition-all cursor-pointer"
                      >
                        Edit Permissions
                      </button>
                    )}
                    {member.status === 'Active' ? (
                      <button
                        onClick={() => {
                          if (window.confirm(`Revoke sharing access for ${member.name}?`)) {
                            revokeFamilyMember(member.id);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#9F1239] bg-[#FFF1F2] hover:bg-[#FFE4E6] border border-[#FECDD3] transition-all cursor-pointer"
                      >
                        Revoke Access
                      </button>
                    ) : (
                      <span className="text-xs text-[#9F1239] font-semibold">Access Revoked</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Member Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMember ? `Permissions for ${editingMember.name}` : 'Add Family Member or Caregiver'}
        subtitle="Configure selective sharing privileges"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {!editingMember && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Elena Rivera, Dr. Jenkins"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Relationship</label>
                  <select
                    value={relationship}
                    onChange={e => setRelationship(e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="Parent">Parent</option>
                    <option value="Spouse">Spouse / Partner</option>
                    <option value="Child">Child</option>
                    <option value="Caregiver">Caregiver</option>
                    <option value="Doctor">Doctor / Provider</option>
                    <option value="Guardian">Guardian</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g., elena@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">Phone Number (Optional)</label>
                <input
                  type="tel"
                  placeholder="e.g., +1 (555) 234-8901"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className={inputClass}
                />
              </div>
            </>
          )}

          {/* Granular Permissions Section */}
          <div className="pt-1 space-y-2">
            <label className="block text-xs font-semibold text-[#1F2937]">
              Select Information to Share:
            </label>
            <div className="space-y-0 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] overflow-hidden">
              {[
                {
                  key: 'medicationReminders' as const,
                  title: 'Medication Reminders',
                  desc: 'Allow viewing scheduled doses and adherence',
                },
                {
                  key: 'appointmentInformation' as const,
                  title: 'Appointment Information',
                  desc: 'Share clinic visit dates, times, and locations',
                },
                {
                  key: 'hydrationStatus' as const,
                  title: 'Hydration Status & Habits',
                  desc: 'Share daily hydration and routine habit completion',
                },
                {
                  key: 'selectedHealthRecords' as const,
                  title: 'Selected Health Records',
                  desc: 'Grant viewing access for uploaded medical documents',
                },
              ].map((item, idx, arr) => (
                <label
                  key={item.key}
                  className={`flex items-center justify-between p-3 text-xs text-[#6B7280] cursor-pointer hover:bg-[#F0FDFA] transition-colors ${
                    idx < arr.length - 1 ? 'border-b border-[#E5E7EB]' : ''
                  }`}
                >
                  <div>
                    <strong className="block text-[#1F2937] text-xs font-semibold">{item.title}</strong>
                    <span className="text-xs text-[#9CA3AF]">{item.desc}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={permissions[item.key]}
                    onChange={e =>
                      setPermissions(p => ({ ...p, [item.key]: e.target.checked }))
                    }
                    className="w-4 h-4 text-[#0EA5A4] rounded border-[#E5E7EB] focus:ring-[#0EA5A4]"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-semibold hover:bg-[#F9FAFB] transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              {editingMember ? 'Save Permissions' : 'Send Invite'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
