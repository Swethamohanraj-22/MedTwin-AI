import React, { useState } from 'react';
import {
  LayoutDashboard,
  Pill,
  Droplets,
  Bot,
  Menu,
  X,
  Activity,
  PlusCircle,
  BellRing,
  Utensils,
  CalendarClock,
  FolderHeart,
  BarChart3,
  Users,
  UserCog,
  Sparkles,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import type { ActiveNavPage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';

interface MobileNavProps {
  activePage: ActiveNavPage;
  onNavigate: (page: ActiveNavPage) => void;
  onOpenQuickAction: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activePage,
  onNavigate,
  onOpenQuickAction,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const { pendingRemindersCount, unreadNotificationsCount, resetToDemoData } = useHealthData();

  const handleSelectPage = (page: ActiveNavPage) => {
    onNavigate(page);
    setDrawerOpen(false);
  };

  const getPageTitle = (page: ActiveNavPage): string => {
    switch (page) {
      case 'dashboard': return 'Dashboard';
      case 'health-twin': return 'Health Twin';
      case 'wellness-signals': return 'Wellness Signals';
      case 'health-patterns': return 'Health Patterns';
      case 'emergency': return 'Emergency & Safety';
      case 'reminders': return 'Reminders';
      case 'medicines': return 'My Medicines';
      case 'hydration': return 'Hydration';
      case 'meals': return 'Meals';
      case 'appointments': return 'Appointments';
      case 'records': return 'Medical Records';
      case 'timeline': return 'Health Timeline';
      case 'insights': return 'Insights';
      case 'ai-assistant': return 'MedTwin AI Assistant';
      case 'family': return 'Family Care';
      case 'profile': return 'Profile & Settings';
      default: return 'MedTwin AI';
    }
  };

  const drawerItems = [
    { id: 'dashboard' as ActiveNavPage, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'health-twin' as ActiveNavPage, label: 'Health Twin', icon: Activity },
    { id: 'insights' as ActiveNavPage, label: 'Insights', icon: BarChart3 },
    { id: 'reminders' as ActiveNavPage, label: 'Smart Reminder Center', icon: BellRing, badge: pendingRemindersCount },
    { id: 'medicines' as ActiveNavPage, label: 'My Medicines', icon: Pill },
    { id: 'hydration' as ActiveNavPage, label: 'Hydration Tracker', icon: Droplets },
    { id: 'meals' as ActiveNavPage, label: 'Meals & Routines', icon: Utensils },
    { id: 'appointments' as ActiveNavPage, label: 'Appointments', icon: CalendarClock },
    { id: 'records' as ActiveNavPage, label: 'Medical Records', icon: FolderHeart },
    { id: 'timeline' as ActiveNavPage, label: 'Health Timeline', icon: Activity },
    { id: 'ai-assistant' as ActiveNavPage, label: 'MedTwin AI Assistant', icon: Bot, isAI: true },
    { id: 'wellness-signals' as ActiveNavPage, label: 'Wellness Signals', icon: Sparkles },
    { id: 'health-patterns' as ActiveNavPage, label: 'Health Patterns', icon: BarChart3 },
    { id: 'family' as ActiveNavPage, label: 'Family Care', icon: Users },
    { id: 'emergency' as ActiveNavPage, label: 'Emergency & Safety', icon: Users },
    { id: 'profile' as ActiveNavPage, label: 'Profile & Settings', icon: UserCog },
  ] as { id: ActiveNavPage; label: string; icon: React.ElementType; badge?: number; isAI?: boolean }[];

  return (
    <>
      {/* ── Top Mobile Bar ── */}
      <header
        className="lg:hidden sticky top-0 z-40 bg-white border-b border-[#E5E7EB] px-4 py-3 flex items-center justify-between"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center">
            <Activity className="w-4 h-4 text-[#0EA5A4]" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-[#1F2937] tracking-tight leading-none">
              {getPageTitle(activePage)}
            </h1>
            <span className="text-[10px] text-[#0EA5A4] font-semibold tracking-wide">MedTwin AI</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenQuickAction}
            className="p-1.5 rounded-xl bg-[#F0FDFA] text-[#0EA5A4] hover:bg-[#CCFBF1] transition-colors cursor-pointer border border-[#99F6E4]"
            aria-label="Quick Action"
          >
            <PlusCircle className="w-5 h-5" />
          </button>
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-1.5 rounded-xl text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#1F2937] transition-colors relative cursor-pointer"
            aria-label="Open Menu Drawer"
          >
            <Menu className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#9F1239] ring-2 ring-white" />
            )}
          </button>
        </div>
      </header>

      {/* ── Bottom Compact Navigation ── */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E7EB] px-3 py-2 flex items-center justify-around"
        style={{ boxShadow: '0 -4px 12px rgba(0,0,0,0.08), 0 -2px 4px rgba(0,0,0,0.04)' }}
      >
        <button
          onClick={() => handleSelectPage('dashboard')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            activePage === 'dashboard' ? 'text-[#0EA5A4]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={() => handleSelectPage('medicines')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            activePage === 'medicines' ? 'text-[#0EA5A4]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
          }`}
        >
          <Pill className="w-5 h-5" />
          <span className="text-[10px] font-medium">Meds</span>
        </button>

        <button
          onClick={() => handleSelectPage('hydration')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            activePage === 'hydration' ? 'text-[#0EA5A4]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
          }`}
        >
          <Droplets className="w-5 h-5" />
          <span className="text-[10px] font-medium">Water</span>
        </button>

        <button
          onClick={() => handleSelectPage('ai-assistant')}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            activePage === 'ai-assistant' ? 'text-[#0EA5A4]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
          }`}
        >
          <div className="relative">
            <Bot className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#0EA5A4] ring-2 ring-white" />
          </div>
          <span className="text-[10px] font-medium">AI Chat</span>
        </button>

        <button
          onClick={() => setDrawerOpen(true)}
          className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
            drawerOpen ? 'text-[#0EA5A4]' : 'text-[#9CA3AF] hover:text-[#6B7280]'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] font-medium">All Pages</span>
        </button>
      </nav>

      {/* ── Slide-over Drawer ── */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />

          <div
            className="relative ml-auto w-4/5 max-w-sm bg-white h-full flex flex-col z-10 border-l border-[#E5E7EB]"
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)' }}
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0EA5A4] flex items-center justify-center font-bold text-xs">
                  MT
                </div>
                <span className="text-sm font-bold text-[#1F2937]">MedTwin AI</span>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F3F4F6] cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto p-3 space-y-0.5">
              {drawerItems.map(item => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectPage(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                      isActive
                        ? 'bg-[#F0FDFA] text-[#0F766E] font-bold border border-[#99F6E4]'
                        : 'text-[#6B7280] hover:bg-[#F8FAFC] hover:text-[#1F2937]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#0EA5A4]' : 'text-[#9CA3AF]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.isAI ? (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5" /> AI
                      </span>
                    ) : (
                      item.badge !== undefined && item.badge > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]">
                          {item.badge}
                        </span>
                      )
                    )}
                  </button>
                );
              })}
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#E5E7EB] space-y-3">
              {user?.isDemoUser && (
                <div className="flex items-center justify-between text-xs text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-xl px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#92400E] animate-pulse" />
                    <span className="font-bold">DEMO MODE</span>
                  </div>
                  <button
                    onClick={() => {
                      if (window.confirm('Reset demo data to initial state?')) {
                        resetToDemoData();
                        setDrawerOpen(false);
                      }
                    }}
                    className="text-[#0EA5A4] font-semibold flex items-center gap-1 cursor-pointer hover:text-[#0D9488]"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#F0FDFA] border border-[#99F6E4] text-[#0EA5A4] font-bold flex items-center justify-center text-xs">
                    {user?.fullName?.charAt(0) || 'A'}
                  </div>
                  <span className="text-xs font-bold text-[#1F2937] truncate max-w-[140px]">{user?.fullName || 'User'}</span>
                </div>
                <button
                  onClick={() => { logout(); setDrawerOpen(false); }}
                  className="text-xs text-[#9F1239] font-semibold flex items-center gap-1 cursor-pointer hover:text-[#7F1D1D]"
                >
                  <LogOut className="w-3.5 h-3.5" /> Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
