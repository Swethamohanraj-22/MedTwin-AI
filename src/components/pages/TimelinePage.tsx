import React, { useState } from 'react';
import {
  Activity,
  Pill,
  Droplets,
  Utensils,
  CalendarClock,
  FolderHeart,
  BellRing,
  Sparkles,
  Calendar,
  Clock,
  Filter,
  Plus,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { getTodayDateStr } from '../../lib/demoData';
import type { TimelineEventType } from '../../types';

export const TimelinePage: React.FC = () => {
  const { timeline, addTimelineEvent } = useHealthData();
  const [filterType, setFilterType] = useState<string>('all');

  // Custom Event Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventDesc, setEventDesc] = useState('');
  const [eventType, setEventType] = useState<TimelineEventType>('routine_logged');

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    addTimelineEvent({
      type: eventType,
      title: eventTitle.trim(),
      description: eventDesc.trim() || 'Custom personal routine entry logged',
      time: timeStr,
      date: getTodayDateStr(),
      badgeColor: 'teal',
    });

    setEventTitle('');
    setEventDesc('');
    setIsModalOpen(false);
  };

  const getEventIcon = (type: TimelineEventType) => {
    switch (type) {
      case 'medicine_taken':
      case 'medicine_missed':
        return <Pill className="w-4 h-4 text-[#0EA5A4]" />;
      case 'water_logged':
        return <Droplets className="w-4 h-4 text-[#0EA5A4]" />;
      case 'meal_logged':
        return <Utensils className="w-4 h-4 text-[#0EA5A4]" />;
      case 'appointment_scheduled':
      case 'appointment_completed':
        return <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />;
      case 'record_uploaded':
        return <FolderHeart className="w-4 h-4 text-[#0EA5A4]" />;
      case 'reminder_completed':
        return <BellRing className="w-4 h-4 text-[#0EA5A4]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#0EA5A4]" />;
    }
  };

  const filteredTimeline = timeline.filter(item => {
    if (filterType === 'all') return true;
    if (filterType === 'medicine') return item.type.includes('medicine');
    if (filterType === 'hydration') return item.type.includes('water');
    if (filterType === 'meal') return item.type.includes('meal');
    if (filterType === 'appointment') return item.type.includes('appointment');
    if (filterType === 'record') return item.type.includes('record');
    if (filterType === 'reminder') return item.type.includes('reminder');
    return true;
  });

  // Group events by date
  const groupedByDate: { [dateStr: string]: typeof timeline } = {};
  filteredTimeline.forEach(event => {
    const key = event.date || 'Earlier';
    if (!groupedByDate[key]) {
      groupedByDate[key] = [];
    }
    groupedByDate[key].push(event);
  });

  const todayStr = getTodayDateStr();

  const getDateLabel = (dateStr: string) => {
    if (dateStr === todayStr) return 'Today';
    return dateStr;
  };

  const inputCls = "w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#0EA5A4]" />
            Health Timeline
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            A chronological timeline of your medicines, hydration, meals, visits, and reminders.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Log Activity</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div
        className="bg-white rounded-2xl border border-[#E5E7EB] p-3 flex items-center gap-2 overflow-x-auto"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <Filter className="w-4 h-4 text-[#9CA3AF] ml-2 mr-1 flex-shrink-0" />
        {[
          { id: 'all', label: 'All Activities' },
          { id: 'medicine', label: 'Medicines' },
          { id: 'hydration', label: 'Hydration' },
          { id: 'meal', label: 'Meals' },
          { id: 'appointment', label: 'Appointments' },
          { id: 'record', label: 'Records' },
          { id: 'reminder', label: 'Reminders' },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilterType(f.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              filterType === f.id
                ? 'bg-[#0EA5A4] text-white shadow-sm'
                : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1F2937]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Timeline Stream */}
      {filteredTimeline.length === 0 ? (
        <EmptyState
          icon={Activity}
          title="No timeline events recorded yet"
          description="Activities such as taking medicines, logging water, or saving meals will appear in your timeline automatically."
          actionText="Log An Event"
          onAction={() => setIsModalOpen(true)}
        />
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedByDate).map(([dateStr, events]) => (
            <div key={dateStr} className="space-y-4">
              {/* Date Header Pill */}
              <div className="sticky top-16 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] text-xs font-semibold shadow-sm">
                <Calendar className="w-3.5 h-3.5" />
                <span>{getDateLabel(dateStr)}</span>
                <span className="text-[#99F6E4]">•</span>
                <span className="text-[11px] font-normal text-[#0F766E]/70">
                  {events.length} event{events.length === 1 ? '' : 's'}
                </span>
              </div>

              {/* Vertical Timeline Line and Items */}
              <div className="relative pl-6 space-y-4 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#0EA5A4]/20">
                {events.map(event => (
                  <div
                    key={event.id}
                    className="relative flex items-start gap-4 bg-white rounded-2xl border border-[#E5E7EB] p-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-[#99F6E4]"
                    style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
                  >
                    {/* Event Icon Node on line */}
                    <div className="absolute -left-6 top-4 w-6 h-6 rounded-full bg-white border-2 border-[#0EA5A4]/30 flex items-center justify-center shadow-sm">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5A4]" />
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#E5E7EB] flex items-center justify-center flex-shrink-0">
                      {getEventIcon(event.type)}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className="text-sm font-bold text-[#1F2937]">{event.title}</h3>
                        <span className="text-xs text-[#9CA3AF] flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          {event.time}
                        </span>
                      </div>
                      <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Manual Activity Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log Routine Event"
        subtitle="Add a milestone to your chronological health journey"
      >
        <form onSubmit={handleAddEvent} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Activity Title *</label>
            <input
              type="text"
              required
              placeholder="e.g., Completed 20 min morning stretch"
              value={eventTitle}
              onChange={e => setEventTitle(e.target.value)}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Category</label>
            <select
              value={eventType}
              onChange={e => setEventType(e.target.value as TimelineEventType)}
              className={inputCls}
            >
              <option value="routine_logged">General Routine / Wellness Habit</option>
              <option value="medicine_taken">Medicine / Supplement Dose</option>
              <option value="water_logged">Hydration</option>
              <option value="meal_logged">Meal / Nutrition</option>
              <option value="appointment_completed">Doctor Visit Milestone</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Description / Notes</label>
            <textarea
              rows={2}
              placeholder="e.g., Felt refreshed, logged as part of personal routine habit"
              value={eventDesc}
              onChange={e => setEventDesc(e.target.value)}
              className={`${inputCls} resize-none`}
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#6B7280] border border-[#E5E7EB] rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Add to Timeline
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
