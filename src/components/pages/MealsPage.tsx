import React, { useState } from 'react';
import {
  Utensils,
  Plus,
  CheckCircle2,
  Trash2,
  Edit2,
  Clock,
  Coffee,
  Sun,
  Moon,
  Cookie,
  ShieldAlert,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { Modal } from '../common/Modal';
import { getTodayDateStr } from '../../lib/demoData';
import type { Meal, MealCategory } from '../../types';

export const MealsPage: React.FC = () => {
  const {
    meals,
    addMeal,
    updateMeal,
    deleteMeal,
    toggleMealCompleted,
  } = useHealthData();

  const todayStr = getTodayDateStr();
  const todayMeals = meals.filter(m => m.date === todayStr);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null);

  // Form Fields
  const [category, setCategory] = useState<MealCategory>('Breakfast');
  const [name, setName] = useState('');
  const [time, setTime] = useState('08:30 AM');
  const [completed, setCompleted] = useState(true);
  const [notes, setNotes] = useState('');

  const openAddModal = (presetCategory?: MealCategory) => {
    setEditingMeal(null);
    setCategory(presetCategory || 'Breakfast');
    setName('');
    setTime(
      presetCategory === 'Breakfast'
        ? '08:15 AM'
        : presetCategory === 'Lunch'
        ? '01:00 PM'
        : presetCategory === 'Dinner'
        ? '08:00 PM'
        : '04:30 PM'
    );
    setCompleted(true);
    setNotes('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: Meal) => {
    setEditingMeal(item);
    setCategory(item.mealType);
    setName(item.name);
    setTime(item.time);
    setCompleted(item.completed);
    setNotes(item.notes || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingMeal) {
      updateMeal({
        ...editingMeal,
        mealType: category,
        name: name.trim(),
        time,
        completed,
        notes: notes.trim() || undefined,
      });
    } else {
      addMeal({
        mealType: category,
        name: name.trim(),
        time,
        date: todayStr,
        completed,
        notes: notes.trim() || undefined,
      });
    }
    setIsModalOpen(false);
  };

  const categories: { type: MealCategory; label: string; icon: React.ElementType }[] = [
    { type: 'Breakfast', label: 'Breakfast', icon: Coffee },
    { type: 'Lunch', label: 'Lunch', icon: Sun },
    { type: 'Dinner', label: 'Dinner', icon: Moon },
    { type: 'Snacks', label: 'Snacks & Extras', icon: Cookie },
  ];

  const completedTodayCount = todayMeals.filter(m => m.completed).length;

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <div
        className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4 flex items-start gap-3"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <ShieldAlert className="w-5 h-5 text-[#92400E] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-[#92400E] leading-relaxed">
          <strong className="font-semibold">Tracking Routine Only:</strong> MedTwin AI provides personal dietary routine logging. It does{' '}
          <strong>not</strong> prescribe medical diet plans, count clinical calories, or provide nutritional diagnosis.
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#1F2937] flex items-center gap-2">
            <Utensils className="w-5 h-5 text-[#0EA5A4]" />
            <span>Meals & Routines</span>
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Log your daily nutrition timing and maintain consistent nourishment patterns.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] rounded-full px-2.5 py-0.5 text-xs font-medium">
            {completedTodayCount} of {todayMeals.length || 4} logged today
          </span>
          <button
            onClick={() => openAddModal()}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Meal</span>
          </button>
        </div>
      </div>

      {/* Four Category Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map(cat => {
          const Icon = cat.icon;
          const itemsInCat = todayMeals.filter(m => m.mealType === cat.type);

          return (
            <div
              key={cat.type}
              className="bg-white rounded-2xl border border-[#E5E7EB] p-5 space-y-3.5 flex flex-col justify-between transition-all duration-200"
              style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#0EA5A4]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#1F2937]">{cat.label}</h3>
                      <p className="text-[11px] text-[#6B7280]">
                        {itemsInCat.length === 0 ? 'Not recorded yet' : `${itemsInCat.length} entry recorded`}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => openAddModal(cat.type)}
                    className="p-1.5 text-[#9CA3AF] hover:text-[#0EA5A4] hover:bg-[#F0FDFA] rounded-lg transition-colors cursor-pointer"
                    title={`Add ${cat.label}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {itemsInCat.length === 0 ? (
                  <div className="py-6 text-center">
                    <p className="text-xs text-[#9CA3AF]">No {cat.label.toLowerCase()} logged for today.</p>
                    <button
                      onClick={() => openAddModal(cat.type)}
                      className="text-xs text-[#0EA5A4] font-semibold hover:underline mt-1 cursor-pointer"
                    >
                      + Log {cat.label}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {itemsInCat.map(item => (
                      <div
                        key={item.id}
                        className={`p-3.5 rounded-xl border transition-all duration-200 ${
                          item.completed
                            ? 'border-[#BBF7D0] bg-[#F0FDF4]'
                            : 'border-[#E5E7EB] bg-[#F9FAFB]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <button
                              onClick={() => toggleMealCompleted(item.id)}
                              className={`mt-0.5 p-1 rounded-md transition-colors cursor-pointer ${
                                item.completed
                                  ? 'text-[#15803D] bg-[#DCFCE7]'
                                  : 'text-[#9CA3AF] hover:text-[#0EA5A4]'
                              }`}
                              title={item.completed ? 'Mark incomplete' : 'Mark completed'}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <div>
                              <h4 className="text-xs font-bold text-[#1F2937]">
                                {item.name}
                              </h4>
                              <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280] mt-0.5">
                                <Clock className="w-3 h-3 text-[#9CA3AF]" />
                                <span>{item.time}</span>
                                <span className="text-[#E5E7EB]">•</span>
                                <span className={item.completed ? 'text-[#15803D] font-semibold' : 'text-[#92400E]'}>
                                  {item.completed ? 'Consumed' : 'Planned'}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openEditModal(item)}
                              className="p-1 text-[#9CA3AF] hover:text-[#1F2937] rounded-md hover:bg-[#F3F4F6] cursor-pointer transition-colors"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                if (window.confirm('Delete this meal entry?')) {
                                  deleteMeal(item.id);
                                }
                              }}
                              className="p-1 text-[#9CA3AF] hover:text-[#9F1239] rounded-md hover:bg-[#FFF1F2] cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {item.notes && (
                          <p className="text-[11px] text-[#6B7280] mt-2 bg-white p-2 rounded-lg border border-[#F3F4F6] italic">
                            "{item.notes}"
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Meal Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMeal ? 'Edit Meal' : 'Add Meal / Routine'}
        subtitle="Log what you ate or plan to eat"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Meal Section</label>
            <div className="flex p-1 bg-[#F3F4F6] rounded-xl gap-0.5">
              {(['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as MealCategory[]).map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-white text-[#0EA5A4] shadow-sm border border-[#E5E7EB]'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Meal / Food Description *</label>
            <input
              type="text"
              required
              placeholder="e.g., Oatmeal with fruits, Lentil soup with whole grain bread"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1F2937] mb-1">Time</label>
              <input
                type="text"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#0EA5A4]/30 focus:border-[#0EA5A4] transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input
                type="checkbox"
                id="isCompletedCheckbox"
                checked={completed}
                onChange={e => setCompleted(e.target.checked)}
                className="w-4 h-4 rounded border-[#E5E7EB] text-[#0EA5A4] focus:ring-[#0EA5A4] cursor-pointer"
              />
              <label htmlFor="isCompletedCheckbox" className="text-xs font-semibold text-[#1F2937] cursor-pointer">
                Already consumed
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1F2937] mb-1">Notes (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Felt energized, drank a full glass of water with it"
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
              className="bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              {editingMeal ? 'Update Meal' : 'Save Meal'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
