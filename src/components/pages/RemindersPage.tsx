import React, { useState } from 'react';
import {
  BellRing,
  Plus,
  CheckCircle2,
  Clock,
  Trash2,
  Edit2,
  Pill,
  Droplets,
  Utensils,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { StatusBadge } from '../common/StatusBadge';
import type { SmartReminder, ReminderCategory, ReminderFrequency } from '../../types';

export const RemindersPage: React.FC = () => {
  const {
    reminders,
    addReminder,
    updateReminder,
    deleteReminder,
    toggleReminderStatus,
  } = useHealthData();

  const [activeTab, setActiveTab] = useState<'Pending' | 'Completed' | 'All'>('Pending');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<SmartReminder | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('Medicines');
  const [time, setTime] = useState('08:30 AM');
  const [frequency, setFrequency] = useState<ReminderFrequency>('Daily');
  const [notes, setNotes] = useState('');

  const openAddModal = () => {
    setEditingReminder(null);
    setName('');
    setCategory('Medicines');
    setTime('08:30 AM');
    setFrequency('Daily');
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: SmartReminder) => {
    setEditingReminder(item);
    setName(item.name);
    setCategory(item.category);
    setTime(item.time);
    setFrequency(item.frequency);
    setNotes(item.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingReminder) {
      updateReminder({
        ...editingReminder,
        name: name.trim(),
        category,
        time,
        frequency,
        notes: notes.trim() || undefined,
      });
    } else {
      addReminder({
        name: name.trim(),
        category,
        time,
        frequency,
        status: 'Pending',
        notes: notes.trim() || undefined,
      });
    }
    setIsModalOpen(false);
  };

  const getCategoryIcon = (cat: ReminderCategory) => {
    switch (cat) {
      case 'Medicines':    return <Pill className="w-4 h-4 text-[#0EA5A4]" />;
      case 'Hydration':   return <Droplets className="w-4 h-4 text-[#0EA5A4]" />;
      case 'Meals':       return <Utensils className="w-4 h-4 text-[#0EA5A4]" />;
      case 'Appointments':return <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />;
      default:            return <Sparkles className="w-4 h-4 text-[#0EA5A4]" />;
    }
  };

  const getCategoryBadgeClass = (cat: ReminderCategory) => {
    switch (cat) {
      case 'Medicines':    return 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]';
      case 'Hydration':   return 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]';
      case 'Meals':       return 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]';
      case 'Appointments':return 'bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]';
      default:            return 'bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB]';
    }
  };

  const filteredReminders = reminders.filter(item => {
    const statusMatch = activeTab === 'All' ? true : item.status === activeTab;
    const categoryMatch = selectedCategory === 'All' ? true : item.category === selectedCategory;
    return statusMatch && categoryMatch;
  });

  const pendingCount = reminders.filter(r => r.status === 'Pending').length;
  const completedCount = reminders.filter(r => r.status === 'Completed').length;

  const tabs: Array<'Pending' | 'Completed' | 'All'> = ['Pending', 'Completed', 'All'];
  const tabLabels: Record<string, string> = {
    Pending: `Pending (${pendingCount})`,
    Completed: `Completed (${completedCount})`,
    All: `All (${reminders.length})`,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
              <BellRing className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            Smart Reminder Center
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Configure intelligent alerts for medicines, hydration, meals, and appointments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Reminder</span>
        </button>
      </div>

      {/* Tabs & Category Filter */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] p-4 shadow-sm space-y-3"
           style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex p-1 bg-[#F3F4F6] rounded-xl gap-0.5">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white text-[#0EA5A4] shadow-sm border border-[#E5E7EB]'
                    : 'text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>

          {/* Category Dropdown Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#6B7280]">Category:</span>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="text-xs font-medium bg-white border border-[#E5E7EB] rounded-xl px-3 py-1.5 text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] cursor-pointer transition-colors"
            >
              <option value="All">All Categories</option>
              <option value="Medicines">Medicines</option>
              <option value="Hydration">Hydration</option>
              <option value="Meals">Meals</option>
              <option value="Appointments">Appointments</option>
              <option value="Custom routines">Custom routines</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reminders List */}
      {filteredReminders.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-[#F0FDFA] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <BellRing className="w-8 h-8 text-[#0EA5A4]" />
          </div>
          <h3 className="text-sm font-semibold text-[#1F2937] mb-1">
            No {activeTab.toLowerCase()} reminders found
          </h3>
          <p className="text-xs text-[#6B7280] mb-4">
            Create your first reminder to build consistent preventive healthcare routines.
          </p>
          <button
            onClick={openAddModal}
            className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2 text-xs font-semibold transition-all"
          >
            Create Reminder
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredReminders.map(item => {
            const isDone = item.status === 'Completed';
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-4 transition-all duration-200 flex flex-col justify-between hover:-translate-y-0.5 ${
                  isDone
                    ? 'border-[#E5E7EB] opacity-80'
                    : 'border-l-4 border-l-[#0EA5A4] border-[#E5E7EB] hover:shadow-md'
                }`}
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center flex-shrink-0">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div>
                        <h3 className={`text-sm font-bold ${isDone ? 'line-through text-[#9CA3AF]' : 'text-[#1F2937]'}`}>
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-[#6B7280] mt-0.5 flex-wrap">
                          <span className="font-semibold text-[#1F2937] flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#0EA5A4]" />
                            {item.time}
                          </span>
                          <span>•</span>
                          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${getCategoryBadgeClass(item.category)}`}>
                            {item.category}
                          </span>
                          <span className="bg-[#F9FAFB] text-[#6B7280] border border-[#E5E7EB] rounded-full px-2.5 py-0.5 text-[10px] font-medium">
                            {item.frequency}
                          </span>
                        </div>
                      </div>
                    </div>

                    <StatusBadge status={item.status} />
                  </div>

                  {item.notes && (
                    <p className="text-xs text-[#6B7280] mt-3 bg-[#F8FAFC] p-2.5 rounded-xl border border-[#E5E7EB] leading-relaxed">
                      {item.notes}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#F3F4F6]">
                  <button
                    onClick={() => toggleReminderStatus(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isDone
                        ? 'bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]'
                        : 'bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isDone ? 'Mark as Pending' : 'Mark Completed'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#1F2937] rounded-lg hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                      title="Edit reminder"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete reminder "${item.name}"?`)) {
                          deleteReminder(item.id);
                        }
                      }}
                      className="p-1.5 text-[#9CA3AF] hover:text-[#9F1239] rounded-lg hover:bg-[#FFF1F2] transition-colors cursor-pointer"
                      title="Delete reminder"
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
        title={editingReminder ? 'Edit Reminder' : 'Create Smart Reminder'}
        subtitle="Stay consistent with preventive habits"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Reminder Name *</label>
            <input
              type="text"
              required
              placeholder="e.g., Morning Vitamin D3, Drink 1 Glass Water"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as ReminderCategory)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              >
                <option value="Medicines">Medicines</option>
                <option value="Hydration">Hydration</option>
                <option value="Meals">Meals</option>
                <option value="Appointments">Appointments</option>
                <option value="Custom routines">Custom routines</option>
              </select>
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

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Frequency</label>
            <select
              value={frequency}
              onChange={e => setFrequency(e.target.value as ReminderFrequency)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            >
              <option value="Daily">Daily</option>
              <option value="Weekdays">Weekdays</option>
              <option value="Weekends">Weekends</option>
              <option value="Every 2 Hours">Every 2 Hours</option>
              <option value="Once">Once</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes / Instructions</label>
            <input
              type="text"
              placeholder="e.g., Take with breakfast and full glass of water"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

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
              {editingReminder ? 'Update Reminder' : 'Save Reminder'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
