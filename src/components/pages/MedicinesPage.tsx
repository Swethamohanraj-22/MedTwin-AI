import React, { useState } from 'react';
import {
  Pill,
  Plus,
  Check,
  X,
  Clock,
  Calendar,
  Trash2,
  Edit3,
  ShieldAlert,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { StatusBadge } from '../common/StatusBadge';
import { getTodayDateStr, getRelativeDateStr } from '../../lib/demoData';
import type { Medicine } from '../../types';

export const MedicinesPage: React.FC = () => {
  const {
    medicines,
    medicationLogs,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    markMedicationStatus,
  } = useHealthData();

  const todayStr = getTodayDateStr();
  const todayLogs = medicationLogs.filter(log => log.date === todayStr);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Medicine | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('08:30 AM');
  const [frequency, setFrequency] = useState('Once daily');
  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(getRelativeDateStr(30));
  const [timingRule, setTimingRule] = useState<'After food' | 'Before food' | 'With water' | 'At bedtime'>('After food');
  const [notes, setNotes] = useState('');

  const openAddModal = () => {
    setEditingMed(null);
    setName('');
    setDosage('');
    setTime('08:30 AM');
    setFrequency('Once daily');
    setStartDate(todayStr);
    setEndDate(getRelativeDateStr(30));
    setTimingRule('After food');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: Medicine) => {
    setEditingMed(item);
    setName(item.name);
    setDosage(item.dosage);
    setTime(item.time);
    setFrequency(item.frequency);
    setStartDate(item.startDate);
    setEndDate(item.endDate || '');
    setTimingRule(item.timingRule || 'After food');
    setNotes(item.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;

    if (editingMed) {
      updateMedicine({
        ...editingMed,
        name: name.trim(),
        dosage: dosage.trim(),
        time,
        frequency,
        startDate,
        endDate: endDate || undefined,
        timingRule,
        notes: notes.trim() || undefined,
      });
    } else {
      addMedicine({
        name: name.trim(),
        dosage: dosage.trim(),
        time,
        frequency,
        startDate,
        endDate: endDate || undefined,
        timingRule,
        notes: notes.trim() || undefined,
      });
    }
    setIsModalOpen(false);
  };

  const takenCount = todayLogs.filter(l => l.status === 'Taken').length;
  const totalCount = todayLogs.length || medicines.length;

  return (
    <div className="space-y-6">
      {/* Safety Header Disclaimer */}
      <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
        <ShieldAlert className="w-5 h-5 text-[#92400E] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#92400E] leading-relaxed">
          <strong className="font-semibold">Important Medication Adherence Notice:</strong> MedTwin AI is a routine tracking companion. It does{' '}
          <strong>not</strong> recommend medications, prescribe dosages, or replace physician guidance. Always consult your prescribing doctor or pharmacist before making any changes.
        </div>
      </div>

      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <Pill className="w-5 h-5 text-[#0EA5A4]" />
            <span>My Medicines</span>
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Log your daily supplements and prescribed medication schedule with adherence tracking.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Medicine</span>
        </button>
      </div>

      {/* Today's Schedule Card */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-5 transition-all duration-200"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">Today's Schedule ({todayStr})</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              {takenCount} of {totalCount} doses recorded today
            </p>
          </div>
          <span className="bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] rounded-full px-2.5 py-0.5 text-xs font-medium">
            Adherence: {totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 100}%
          </span>
        </div>

        {todayLogs.length === 0 && medicines.length === 0 ? (
          <EmptyState
            icon={Pill}
            title="No medication scheduled today"
            description="Add your first medicine or supplement schedule above."
            actionText="Add Medicine"
            onAction={openAddModal}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {todayLogs.map(log => {
              const isTaken = log.status === 'Taken';
              const isMissed = log.status === 'Missed';
              return (
                <div
                  key={log.id}
                  className={`p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                    isTaken
                      ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                      : isMissed
                      ? 'border-[#FECDD3] bg-[#FFF1F2]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#99F6E4] hover:shadow-sm'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center flex-shrink-0">
                          <Pill className="w-4 h-4 text-[#0EA5A4]" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#1F2937] leading-snug">{log.medicineName}</h3>
                          <p className="text-xs text-[#0F766E] font-semibold">{log.dosage}</p>
                        </div>
                      </div>
                      <StatusBadge status={log.status} />
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#6B7280] pt-1">
                      <Clock className="w-3.5 h-3.5 text-[#9CA3AF]" />
                      <span>{log.scheduledTime}</span>
                      {log.takenAt && (
                        <span className="text-[#15803D] font-medium">• Taken at {log.takenAt}</span>
                      )}
                    </div>

                    {log.notes && (
                      <p className="text-[11px] text-[#6B7280] bg-[#F9FAFB] p-2 rounded-lg border border-[#F3F4F6] italic">
                        "{log.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-3 mt-3 border-t border-[#F3F4F6]">
                    <button
                      onClick={() => markMedicationStatus(log.id, 'Taken')}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isTaken
                          ? 'bg-[#15803D] text-white'
                          : 'bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isTaken ? 'Taken ✓' : 'Mark Taken'}</span>
                    </button>

                    <button
                      onClick={() => markMedicationStatus(log.id, 'Missed')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isMissed
                          ? 'bg-[#9F1239] text-white'
                          : 'text-[#9CA3AF] hover:text-[#9F1239] hover:bg-[#FFF1F2]'
                      }`}
                      title="Mark dose missed"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* All Medicines Library */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-5 transition-all duration-200"
        style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-[#1F2937]">All Active Medicines & Supplements</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Master list of prescribed medications and regular vitamins</p>
          </div>
          <span className="bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB] rounded-full px-2.5 py-0.5 text-xs font-medium">
            {medicines.length} registered
          </span>
        </div>

        {medicines.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Pill className="w-8 h-8 text-[#0EA5A4]" />
            </div>
            <h3 className="text-sm font-semibold text-[#1F2937] mb-1">No medicines added</h3>
            <p className="text-xs text-[#6B7280] mb-4">Add your first medicine or supplement to get started.</p>
            <button
              onClick={openAddModal}
              className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2 text-xs font-semibold transition-all"
            >
              Add First Medicine
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6]">
            {medicines.map(item => (
              <div
                key={item.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F9FAFB] rounded-xl px-2 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Pill className="w-4 h-4 text-[#0EA5A4]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2937]">{item.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mt-0.5">
                      <span className="font-semibold text-[#1F2937]">{item.dosage}</span>
                      <span>•</span>
                      <span>{item.frequency}</span>
                      <span>•</span>
                      <span className="bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] rounded-full px-2 py-0.5 text-[11px] font-medium">
                        {item.timingRule || 'After food'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-[#9CA3AF] mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Started: {item.startDate}
                      </span>
                      {item.endDate && <span>Until: {item.endDate}</span>}
                    </div>

                    {item.notes && (
                      <p className="text-xs text-[#6B7280] mt-1.5 italic">Note: {item.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#1F2937] rounded-lg hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                    title="Edit details"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Remove ${item.name} from your medications list?`)) {
                        deleteMedicine(item.id);
                      }
                    }}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#9F1239] rounded-lg hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                    title="Delete medicine"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Medicine Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMed ? 'Edit Medication' : 'Add Medication / Supplement'}
        subtitle="Manage personal medication schedule and adherence rules"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Medicine Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Vitamin D3, Metformin, Omega 3"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Dosage *</label>
              <input
                type="text"
                required
                placeholder="e.g., 500mg, 1 tablet"
                value={dosage}
                onChange={e => setDosage(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Time</label>
              <input
                type="text"
                placeholder="e.g., 08:30 AM"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Frequency</label>
              <select
                value={frequency}
                onChange={e => setFrequency(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="As needed">As needed</option>
                <option value="Weekly">Weekly</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Timing Rule</label>
              <select
                value={timingRule}
                onChange={e => setTimingRule(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="After food">After food</option>
                <option value="Before food">Before food</option>
                <option value="With water">With water</option>
                <option value="At bedtime">At bedtime</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">End Date (Optional)</label>
              <input
                type="date"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes / Prescribing Physician</label>
            <input
              type="text"
              placeholder="e.g., Prescribed by Dr. Jenkins after lipid review"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="bg-[#F0FDFA] hover:bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4] rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2.5 text-sm font-semibold transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              {editingMed ? 'Update Medication' : 'Save Medication'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
