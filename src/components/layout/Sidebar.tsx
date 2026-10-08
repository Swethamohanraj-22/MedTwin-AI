import React from 'react';
import {
  LayoutDashboard,
  BellRing,
  Pill,
  Droplets,
  Utensils,
  CalendarClock,
  FolderHeart,
  Activity,
  BarChart3,
  Bot,
  Users,
  UserCog,
  PlusCircle,
  RotateCcw,
  LogOut,
  Sparkles,
  Heart,
  Brain,
  Zap,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import type { ActiveNavPage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthDataContext';

interface SidebarProps {
  activePage: ActiveNavPage;
  onNavigate: (page: ActiveNavPage) => void;
  onOpenQuickAction: () => void;
}

interface NavItem {
  id: ActiveNavPage;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onNavigate,
  onOpenQuickAction,
}) => {
  const { user, logout } = useAuth();
  const { pendingRemindersCount, todayMedicinesTaken, todayMedicinesTotal, resetToDemoData } = useHealthData();

  const navGroups: NavGroup[] = [
    {
      label: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'health-twin', label: 'Health Twin', icon: Heart, badge: 'LIVE' },
        { id: 'insights', label: 'Insights', icon: BarChart3 },
      ],
    },
    {
      label: 'HEALTH',
      items: [
        { id: 'medicines', label: 'My Medicines', icon: Pill, badge: `${todayMedicinesTaken}/${todayMedicinesTotal}` },
        { id: 'hydration', label: 'Hydration', icon: Droplets },
        { id: 'meals', label: 'Meals', icon: Utensils },
        { id: 'appointments', label: 'Appointments', icon: CalendarClock },
        { id: 'records', label: 'Medical Records', icon: FolderHeart },
        { id: 'timeline', label: 'Health Timeline', icon: Activity },
        { id: 'reminders', label: 'Smart Reminders', icon: BellRing, badge: pendingRemindersCount > 0 ? pendingRemindersCount : undefined },
      ],
    },
    {
      label: 'AI',
      items: [
        { id: 'ai-assistant', label: 'MedTwin AI', icon: Bot, badge: 'AI' },
        { id: 'wellness-signals', label: 'Wellness Signals', icon: Zap },
        { id: 'health-patterns', label: 'Health Patterns', icon: Brain },
      ],
    },
    {
      label: 'CARE',
      items: [
        { id: 'family', label: 'Family Care', icon: Users },
        { id: 'emergency', label: 'Emergency & Safety', icon: PhoneCall },
      ],
    },
    {
      label: 'SETTINGS',
      items: [
        { id: 'profile', label: 'Profile / Settings', icon: UserCog },
      ],
    },
  ];

  return (
    <aside
      className="hidden lg:flex flex-col w-72 h-screen sticky top-0 z-30 select-none"
      style={{ padding: '12px 10px', background: 'transparent' }}
    >
      {/* ── White Floating Panel ── */}
      <div
        className="flex flex-col h-full rounded-2xl overflow-hidden"
        style={{
          background: '#FFFFFF',
          border: '1px solid #E5E7EB',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.06), 0 10px 40px -8px rgba(0,0,0,0.10)',
        }}
      >
        {/* Brand Header */}
        <div className="px-5 pt-5 pb-4" style={{ borderBottom: '1px solid #F3F4F6' }}>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white relative flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #0EA5A4, #0D9488)', boxShadow: '0 4px 14px rgba(14,165,164,0.30)' }}
            >
              <Activity className="w-5 h-5" />
              <span
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white animate-pulse"
                style={{ background: '#22c55e' }}
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black tracking-tight" style={{ color: '#1F2937' }}>MedTwin</span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded font-bold tracking-wider text-white"
                  style={{ background: 'linear-gradient(135deg, #0EA5A4, #0D9488)' }}
                >AI</span>
              </div>
              <p className="text-[10px] font-medium" style={{ color: '#6B7280' }}>Your Living Health Twin</p>
            </div>
          </div>
          <div className="mt-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-center" style={{ color: '#9CA3AF' }}>
            PREDICT • PREVENT • PERSONALIZE
          </div>
        </div>

        {/* Quick Health Log */}
        <div className="px-4 pt-3 pb-1">
          <button
            onClick={onOpenQuickAction}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer active:scale-95 text-white"
            style={{ background: 'linear-gradient(135deg, #0EA5A4, #0D9488)', boxShadow: '0 4px 14px rgba(14,165,164,0.30)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(14,165,164,0.45)';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 14px rgba(14,165,164,0.30)';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
            }}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Quick Health Log</span>
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent' }}>
          {navGroups.map(group => (
            <div key={group.label} className="mb-2">
              <div className="px-2 pt-2 pb-1 text-[9px] font-extrabold uppercase tracking-[0.18em]" style={{ color: '#9CA3AF' }}>
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer"
                      style={isActive
                        ? { background: '#F0FDFA', color: '#0F766E', border: '1px solid #99F6E4', fontWeight: 700 }
                        : { background: 'transparent', color: '#6B7280', border: '1px solid transparent', fontWeight: 500 }
                      }
                      onMouseEnter={e => {
                        if (!isActive) {
                          const b = e.currentTarget as HTMLButtonElement;
                          b.style.background = '#F8FFFE';
                          b.style.color = '#0F766E';
                          b.style.border = '1px solid #CCFBF1';
                        }
                      }}
                      onMouseLeave={e => {
                        if (!isActive) {
                          const b = e.currentTarget as HTMLButtonElement;
                          b.style.background = 'transparent';
                          b.style.color = '#6B7280';
                          b.style.border = '1px solid transparent';
                        }
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={isActive
                            ? { background: '#0EA5A4', boxShadow: '0 3px 10px rgba(14,165,164,0.25)' }
                            : { background: '#F3F4F6' }
                          }
                        >
                          <Icon className="w-3.5 h-3.5" style={{ color: isActive ? '#fff' : '#6B7280' }} />
                        </div>
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge !== undefined && (
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded-full font-bold flex-shrink-0 flex items-center gap-0.5"
                          style={item.badge === 'AI'
                            ? { background: '#F0FDFA', color: '#0F766E', border: '1px solid #99F6E4' }
                            : item.badge === 'LIVE'
                            ? { background: '#F0FDF4', color: '#15803D', border: '1px solid #BBF7D0' }
                            : isActive
                            ? { background: '#F0FDFA', color: '#0F766E', border: '1px solid #99F6E4' }
                            : { background: '#F3F4F6', color: '#6B7280', border: '1px solid #E5E7EB' }
                          }
                        >
                          {item.badge === 'AI'
                            ? <><Sparkles className="w-2.5 h-2.5" /> AI</>
                            : item.badge === 'LIVE'
                            ? <><span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#22c55e' }} /> LIVE</>
                            : item.badge
                          }
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-3 pb-3 pt-2 space-y-2" style={{ borderTop: '1px solid #F3F4F6' }}>
          <div
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px]"
            style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', color: '#15803D' }}
          >
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: '#22c55e' }} />
            <span className="font-semibold">Private Health Data</span>
            <span className="ml-auto text-[9px] font-bold">SECURE</span>
          </div>

          {user?.isDemoUser && (
            <div
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px]"
              style={{ background: '#FFFBEB', border: '1px solid #FDE68A', color: '#92400E' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#F59E0B' }} />
                <span className="font-bold">DEMO MODE</span>
                <span className="text-[9px] opacity-70">SAMPLE DATA</span>
              </div>
              <button
                onClick={() => { if (window.confirm('Reset all demo data?')) resetToDemoData(); }}
                className="flex items-center gap-1 font-semibold cursor-pointer"
                style={{ color: '#B45309' }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          )}

          <div className="flex items-center justify-between pt-0.5">
            <div className="flex items-center gap-2 overflow-hidden min-w-0">
              <div
                className="w-8 h-8 rounded-full text-white font-bold flex items-center justify-center text-xs flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #0EA5A4, #0D9488)', boxShadow: '0 3px 10px rgba(14,165,164,0.25)' }}
              >
                {user?.fullName?.charAt(0) || 'A'}
              </div>
              <div className="overflow-hidden min-w-0">
                <p className="text-xs font-bold truncate" style={{ color: '#1F2937' }}>{user?.fullName || 'Alex Rivera'}</p>
                <p className="text-[10px] truncate" style={{ color: '#6B7280' }}>{user?.email || 'alex@example.com'}</p>
              </div>
            </div>
            <button
              onClick={logout}
              title="Log out"
              className="p-1.5 rounded-lg transition-all cursor-pointer"
              style={{ color: '#9CA3AF' }}
              onMouseEnter={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = '#EF4444'; b.style.background = '#FFF1F2'; }}
              onMouseLeave={e => { const b = e.currentTarget as HTMLButtonElement; b.style.color = '#9CA3AF'; b.style.background = 'transparent'; }}
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
