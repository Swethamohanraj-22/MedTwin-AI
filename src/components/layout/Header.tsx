import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  Droplets,
  Pill,
  Sparkles,
  Plus,
  ShieldCheck,
  Bell,
  CheckCheck,
  Trash2,
  CalendarClock,
  Users,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';
import type { ActiveNavPage, NotificationType } from '../../types';

interface HeaderProps {
  onOpenQuickAction: () => void;
  onNavigate: (page: ActiveNavPage) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuickAction, onNavigate }) => {
  const { user } = useAuth();
  const {
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayWaterPercentage,
    todayMedicinesTaken,
    todayMedicinesTotal,
    notifications,
    unreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
  } = useHealthData();

  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications]);

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const getNotifIcon = (type: NotificationType) => {
    switch (type) {
      case 'medication':
        return <Pill className="w-4 h-4 text-[#0EA5A4]" />;
      case 'hydration':
        return <Droplets className="w-4 h-4 text-[#0EA5A4]" />;
      case 'appointment':
        return <CalendarClock className="w-4 h-4 text-[#0EA5A4]" />;
      case 'caregiver':
        return <Users className="w-4 h-4 text-[#92400E]" />;
      default:
        return <Info className="w-4 h-4 text-[#0EA5A4]" />;
    }
  };

  return (
    <header
      className="bg-white border-b border-[#E5E7EB] px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 relative z-30"
      style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
    >
      {/* Welcome & Date */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-base font-extrabold text-[#1F2937] tracking-tight">
            Welcome back, {user?.fullName?.split(' ')[0] || 'Health Hero'}
          </h2>
          {user?.isDemoUser ? (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]">
              <Sparkles className="w-3 h-3 text-[#92400E]" /> Demo Account
            </span>
          ) : (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
              <ShieldCheck className="w-3 h-3 text-[#15803D]" /> Authenticated
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mt-0.5">
          <Calendar className="w-3.5 h-3.5 text-[#9CA3AF]" />
          <span>{formattedDate}</span>
          <span className="text-[#D1D5DB]">•</span>
          <span className="text-[#0EA5A4] font-medium">Portal Active</span>
        </div>
      </div>

      {/* Quick Indicators & Action */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Hydration quick chip */}
        <button
          onClick={() => onNavigate('hydration')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] text-[#0F766E] text-xs font-medium transition-all cursor-pointer"
          title="Click to view hydration details"
        >
          <Droplets className="w-4 h-4 text-[#0EA5A4]" />
          <span>
            {todayWaterTotalMl} / {todayWaterGoalMl} ml ({todayWaterPercentage}%)
          </span>
        </button>

        {/* Medicines quick chip */}
        <button
          onClick={() => onNavigate('medicines')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] text-[#0F766E] text-xs font-medium transition-all cursor-pointer"
          title="Click to view medicines"
        >
          <Pill className="w-4 h-4 text-[#0EA5A4]" />
          <span>
            {todayMedicinesTaken}/{todayMedicinesTotal} Meds
          </span>
        </button>

        {/* Ask AI quick jump */}
        <button
          onClick={() => onNavigate('ai-assistant')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F0FDFA] hover:bg-[#CCFBF1] border border-[#99F6E4] text-[#0F766E] text-xs font-semibold transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#0EA5A4]" />
          <span className="hidden sm:inline">Ask</span> AI
        </button>

        {/* Notification Bell Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F3F4F6] transition-colors relative cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#9F1239] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Dropdown Menu */}
          {showNotifications && (
            <div
              className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-[#E5E7EB] overflow-hidden z-50"
              style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)' }}
            >
              <div className="p-3.5 border-b border-[#E5E7EB] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#1F2937]">Health Alerts & Reminders</span>
                  {unreadNotificationsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-[#FFF1F2] text-[#9F1239] text-[10px] font-bold border border-[#FECDD3]">
                      {unreadNotificationsCount} unread
                    </span>
                  )}
                </div>
                {unreadNotificationsCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-[11px] font-semibold text-[#0EA5A4] hover:text-[#0D9488] flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCheck className="w-3 h-3" /> Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[#F3F4F6]">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#6B7280]">
                    No active notifications. You are all caught up!
                  </div>
                ) : (
                  notifications.map(n => (
                    <div
                      key={n.id}
                      className={`p-3.5 flex items-start gap-3 hover:bg-[#F8FAFC] transition-colors ${
                        !n.isRead ? 'bg-[#F0FDFA]' : ''
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center flex-shrink-0 mt-0.5">
                        {getNotifIcon(n.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="text-xs font-bold text-[#1F2937] truncate">{n.title}</h4>
                          <span className="text-[10px] text-[#9CA3AF] whitespace-nowrap">{n.timestamp}</span>
                        </div>
                        <p className="text-xs text-[#6B7280] mt-0.5 leading-snug">{n.message}</p>
                        {n.actionUrl && (
                          <button
                            onClick={() => {
                              onNavigate(n.actionUrl as ActiveNavPage);
                              markNotificationAsRead(n.id);
                              setShowNotifications(false);
                            }}
                            className="text-[11px] font-bold text-[#0EA5A4] hover:underline mt-1.5 inline-block cursor-pointer"
                          >
                            Open section →
                          </button>
                        )}
                      </div>
                      <button
                        onClick={() => deleteNotification(n.id)}
                        className="p-1 text-[#9CA3AF] hover:text-[#9F1239] rounded cursor-pointer transition-colors"
                        title="Dismiss notification"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Quick Action Button */}
        <button
          onClick={onOpenQuickAction}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0EA5A4] hover:bg-[#0D9488] text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer ml-auto sm:ml-0"
        >
          <Plus className="w-4 h-4" />
          <span>Log Entry</span>
        </button>
      </div>
    </header>
  );
};
