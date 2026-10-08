import React, { useState } from 'react';
import {
  CalendarClock,
  Plus,
  Calendar,
  Clock,
  MapPin,
  Bell,
  Trash2,
  Edit2,
  CheckCircle2,
  User,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { StatusBadge } from '../common/StatusBadge';
import { getTodayDateStr } from '../../lib/demoData';
import type { Appointment, AppointmentStatus } from '../../types';

export const AppointmentsPage: React.FC = () => {
  const {
    appointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  } = useHealthData();

  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Past'>('Upcoming');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApt, setEditingApt] = useState<Appointment | null>(null);

  // Form Fields
  const [doctorName, setDoctorName] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(getTodayDateStr());
  const [time, setTime] = useState('10:00 AM');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<AppointmentStatus>('Upcoming');
  const [reminderEnabled, setReminderEnabled] = useState(true);

  const openAddModal = () => {
    setEditingApt(null);
    setDoctorName('');
    setSpecialty('');
    setTitle('');
    setDate(getTodayDateStr());
    setTime('10:30 AM');
    setLocation('University Student Health Center, Suite 201');
    setNotes('');
    setStatus('Upcoming');
    setReminderEnabled(true);
    setIsModalOpen(true);
  };

  const openEditModal = (item: Appointment) => {
    setEditingApt(item);
    setDoctorName(item.doctorName);
    setSpecialty(item.specialty || '');
    setTitle(item.title);
    setDate(item.date);
    setTime(item.time);
    setLocation(item.location);
    setNotes(item.notes || '');
    setStatus(item.status);
    setReminderEnabled(item.reminderEnabled);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorName.trim() || !title.trim()) return;

    if (editingApt) {
      updateAppointment({
        ...editingApt,
        doctorName: doctorName.trim(),
        specialty: specialty.trim() || undefined,
        title: title.trim(),
        date,
        time,
        location: location.trim() || 'Online Consultation',
        notes: notes.trim() || undefined,
        status,
        reminderEnabled,
      });
    } else {
      addAppointment({
        doctorName: doctorName.trim(),
        specialty: specialty.trim() || undefined,
        title: title.trim(),
        date,
        time,
        location: location.trim() || 'Online Consultation',
        notes: notes.trim() || undefined,
        status: 'Upcoming',
        reminderEnabled,
        reminderLeadHours: 24,
      });
    }
    setIsModalOpen(false);
  };

  const todayStr = getTodayDateStr();

  const upcomingList = appointments
    .filter(a => a.status === 'Upcoming' && a.date >= todayStr)
    .sort((a, b) => new Date(`${a.date}T12:00:00`).getTime() - new Date(`${b.date}T12:00:00`).getTime());

  const pastList = appointments
    .filter(a => a.status === 'Completed' || a.date < todayStr || a.status === 'Cancelled')
    .sort((a, b) => new Date(`${b.date}T12:00:00`).getTime() - new Date(`${a.date}T12:00:00`).getTime());

  const currentList = activeTab === 'Upcoming' ? upcomingList : pastList;

  const tabs: Array<'Upcoming' | 'Past'> = ['Upcoming', 'Past'];
  const tabLabels: Record<string, string> = {
    Upcoming: `Upcoming (${upcomingList.length})`,
    Past: `Past & Completed (${pastList.length})`,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            Appointments Manager
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Organize medical visits, preventive consultations, and provider reminders.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Appointment</span>
        </button>
      </div>

      {/* Tab Bar */}
      <div className="flex p-1 bg-[#F3F4F6] rounded-xl gap-0.5">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-white text-[#0EA5A4] shadow-sm border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#1F2937]'
            }`}
          >
            {tabLabels[tab]}
          </button>
        ))}
      </div>

      {/* Appointment Cards */}
      {currentList.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <CalendarClock className="w-8 h-8 text-[#0EA5A4]" />
          </div>
          <h3 className="text-sm font-semibold text-[#1F2937] mb-1">
            No {activeTab.toLowerCase()} appointments
          </h3>
          <p className="text-xs text-[#6B7280] mb-4">
            {activeTab === 'Upcoming'
              ? 'Schedule your routine health review, dental cleaning, or wellness check.'
              : 'Past visits and clinical consultations will appear here.'}
          </p>
          {activeTab === 'Upcoming' && (
            <button
              onClick={openAddModal}
              className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2 text-xs font-semibold transition-all"
            >
              Schedule Visit
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentList.map(apt => {
            const isPast = apt.status === 'Completed' || apt.date < todayStr;
            const isCancelled = apt.status === 'Cancelled';

            return (
              <div
                key={apt.id}
                className={`bg-white rounded-2xl border p-5 transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5 ${
                  isCancelled
                    ? 'border-[#FECDD3] opacity-80'
                    : isPast
                    ? 'border-[#E5E7EB] opacity-90'
                    : 'border-[#99F6E4] hover:shadow-md'
                }`}
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-[#0F766E] uppercase tracking-wider block">
                        {apt.specialty || 'General Wellness'}
                      </span>
                      <h3 className="text-base font-bold text-[#1F2937] leading-snug mt-0.5">
                        {apt.title}
                      </h3>
                      <p className="text-xs text-[#6B7280] font-semibold flex items-center gap-1.5 mt-1">
                        <User className="w-3.5 h-3.5 text-[#0EA5A4]" />
                        {apt.doctorName}
                      </p>
                    </div>

                    <StatusBadge status={apt.status} />
                  </div>

                  {/* Date, Time, Location */}
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] space-y-1.5 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#0EA5A4]" />
                      <span className="font-semibold text-[#1F2937]">
                        {new Date(`${apt.date}T12:00:00`).toLocaleDateString('en-US', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <Clock className="w-3.5 h-3.5 text-[#0EA5A4]" />
                      <span>{apt.time}</span>
                    </div>

                    <div className="flex items-start gap-2 text-[#6B7280]">
                      <MapPin className="w-3.5 h-3.5 text-[#0EA5A4] mt-0.5 flex-shrink-0" />
                      <span className="truncate">{apt.location}</span>
                    </div>
                  </div>

                  {/* Reminder pill */}
                  <div className="flex items-center gap-1.5 text-xs">
                    <Bell
                      className={`w-3.5 h-3.5 ${
                        apt.reminderEnabled ? 'text-[#0EA5A4]' : 'text-[#9CA3AF]'
                      }`}
                    />
                    <span className={apt.reminderEnabled ? 'text-[#0F766E]' : 'text-[#9CA3AF]'}>
                      {apt.reminderEnabled ? 'Active 24h SMS/App Alert' : 'Reminder Disabled'}
                    </span>
                  </div>

                  {apt.notes && (
                    <p className="text-xs text-[#6B7280] bg-[#F0FDFA] p-2.5 rounded-xl border border-[#99F6E4] leading-relaxed italic">
                      "{apt.notes}"
                    </p>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F3F4F6]">
                  {apt.status === 'Upcoming' ? (
                    <button
                      onClick={() =>
                        updateAppointment({
                          ...apt,
                          status: 'Completed',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0] transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Visited</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#9CA3AF] italic">Past visit recorded</span>
                  )}

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(apt)}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#1F2937] rounded-lg hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                      title="Edit appointment"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete appointment "${apt.title}"?`)) {
                          deleteAppointment(apt.id);
                        }
                      }}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#9F1239] rounded-lg hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                      title="Delete appointment"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingApt ? 'Edit Appointment' : 'Schedule Appointment'}
        subtitle="Manage upcoming healthcare consultations"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Doctor / Provider *</label>
              <input
                type="text"
                required
                placeholder="e.g., Dr. Sarah Jenkins, MD"
                value={doctorName}
                onChange={e => setDoctorName(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Specialty</label>
              <input
                type="text"
                placeholder="e.g., Preventive Wellness, Optometry"
                value={specialty}
                onChange={e => setSpecialty(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Appointment Purpose / Title *</label>
            <input
              type="text"
              required
              placeholder="e.g., Routine Bi-Annual Health Review"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Date *</label>
              <input
                type="date"
                required
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Time</label>
              <input
                type="text"
                placeholder="e.g., 10:30 AM"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Location / Clinic</label>
            <input
              type="text"
              placeholder="e.g., Student Health Center, Suite 302"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes / Instructions</label>
            <input
              type="text"
              placeholder="e.g., Bring recent lipid panel printout and medication list"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#F0FDFA] border border-[#99F6E4]">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#0EA5A4]" />
              <span className="text-xs font-semibold text-[#0F766E]">Send reminder 24 hours prior</span>
            </div>
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={e => setReminderEnabled(e.target.checked)}
              className="w-4 h-4 accent-[#0EA5A4] rounded border-[#E5E7EB] cursor-pointer"
            />
          </div>

          {editingApt && (
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as AppointmentStatus)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 border border-[#E5E7EB] text-[#6B7280] rounded-xl text-xs font-semibold hover:bg-[#F9FAFB] cursor-pointer transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md cursor-pointer transition-all"
            >
              {editingApt ? 'Update Appointment' : 'Save Appointment'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
