import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  Medicine,
  MedicationLog,
  MedicationStatus,
  HydrationLog,
  HydrationSettings,
  Meal,
  Appointment,
  SmartReminder,
  MedicalRecord,
  HealthTimelineEvent,
  FamilyMember,
  CaregiverPermissions,
  AppNotification,
} from '../types';
import {
  INITIAL_MEDICINES,
  INITIAL_MEDICATION_LOGS,
  INITIAL_HYDRATION_SETTINGS,
  INITIAL_HYDRATION_LOGS,
  INITIAL_MEALS,
  INITIAL_APPOINTMENTS,
  INITIAL_REMINDERS,
  INITIAL_RECORDS,
  INITIAL_TIMELINE,
  INITIAL_FAMILY_MEMBERS,
  getTodayDateStr,
} from '../lib/demoData';
import { useAuth } from './AuthContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface HealthDataContextType {
  // State
  medicines: Medicine[];
  medicationLogs: MedicationLog[];
  hydrationSettings: HydrationSettings;
  hydrationLogs: HydrationLog[];
  meals: Meal[];
  appointments: Appointment[];
  reminders: SmartReminder[];
  medicalRecords: MedicalRecord[];
  timeline: HealthTimelineEvent[];
  familyMembers: FamilyMember[];
  notifications: AppNotification[];

  // Computed today aggregates
  todayWaterTotalMl: number;
  todayWaterGoalMl: number;
  todayWaterPercentage: number;
  todayMedicinesTotal: number;
  todayMedicinesTaken: number;
  todayMealsCompleted: number;
  todayMealsTotal: number;
  pendingRemindersCount: number;
  nextAppointment: Appointment | null;
  unreadNotificationsCount: number;

  // Medicine Actions
  addMedicine: (medicine: Omit<Medicine, 'id' | 'userId' | 'createdAt'>) => void;
  updateMedicine: (medicine: Medicine) => void;
  deleteMedicine: (id: string) => void;
  markMedicationStatus: (logId: string, status: MedicationStatus, notes?: string) => void;

  // Hydration Actions
  logWater: (amountMl: number, notes?: string) => void;
  updateHydrationSettings: (settings: Partial<HydrationSettings>) => void;
  deleteHydrationLog: (id: string) => void;

  // Meal Actions
  addMeal: (meal: Omit<Meal, 'id' | 'userId' | 'timestamp'>) => void;
  updateMeal: (meal: Meal) => void;
  deleteMeal: (id: string) => void;
  toggleMealCompleted: (id: string) => void;

  // Appointment Actions
  addAppointment: (appointment: Omit<Appointment, 'id' | 'userId' | 'createdAt'>) => void;
  updateAppointment: (appointment: Appointment) => void;
  deleteAppointment: (id: string) => void;

  // Reminder Actions
  addReminder: (reminder: Omit<SmartReminder, 'id' | 'userId' | 'createdAt'>) => void;
  updateReminder: (reminder: SmartReminder) => void;
  deleteReminder: (id: string) => void;
  toggleReminderStatus: (id: string) => void;

  // Medical Record Actions
  addMedicalRecord: (record: Omit<MedicalRecord, 'id' | 'userId'>) => void;
  deleteMedicalRecord: (id: string) => void;

  // Caregiver / Family Actions
  addFamilyMember: (member: Omit<FamilyMember, 'id' | 'userId' | 'joinedDate'>) => void;
  updateFamilyPermissions: (id: string, permissions: CaregiverPermissions) => void;
  revokeFamilyMember: (id: string) => void;

  // Notification Actions
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  deleteNotification: (id: string) => void;

  // General Actions
  addTimelineEvent: (event: Omit<HealthTimelineEvent, 'id' | 'userId' | 'timestamp'>) => void;
  resetToDemoData: () => void;
}

const HealthDataContext = createContext<HealthDataContextType | undefined>(undefined);

const formatCurrentTime = (): string => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${String(hours).padStart(2, '0')}:${minutes} ${ampm}`;
};

export const HealthDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id || 'demo-user-101';
  const isDemo = user?.isDemoUser ?? true;

  // Helper storage key scoped strictly per user
  const getUserKey = useCallback(
    (feature: string) => (isDemo ? `medtwin_demo_${feature}` : `medtwin_user_${userId}_${feature}`),
    [isDemo, userId]
  );

  // States initialized cleanly based on user identity
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [medicationLogs, setMedicationLogs] = useState<MedicationLog[]>([]);
  const [hydrationSettings, setHydrationSettings] = useState<HydrationSettings>(INITIAL_HYDRATION_SETTINGS);
  const [hydrationLogs, setHydrationLogs] = useState<HydrationLog[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reminders, setReminders] = useState<SmartReminder[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [timeline, setTimeline] = useState<HealthTimelineEvent[]>([]);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Load User Data whenever active user changes
  useEffect(() => {
    if (!user) {
      setMedicines([]);
      setMedicationLogs([]);
      setHydrationLogs([]);
      setMeals([]);
      setAppointments([]);
      setReminders([]);
      setMedicalRecords([]);
      setTimeline([]);
      setFamilyMembers([]);
      setNotifications([]);
      return;
    }

    if (isDemo) {
      // Load sample demo data
      const savedMeds = localStorage.getItem('medtwin_demo_medicines');
      setMedicines(savedMeds ? JSON.parse(savedMeds) : INITIAL_MEDICINES);

      const savedLogs = localStorage.getItem('medtwin_demo_med_logs');
      setMedicationLogs(savedLogs ? JSON.parse(savedLogs) : INITIAL_MEDICATION_LOGS);

      const savedHyd = localStorage.getItem('medtwin_demo_hydration_logs');
      setHydrationLogs(savedHyd ? JSON.parse(savedHyd) : INITIAL_HYDRATION_LOGS);

      const savedSettings = localStorage.getItem('medtwin_demo_hydration_settings');
      setHydrationSettings(savedSettings ? JSON.parse(savedSettings) : INITIAL_HYDRATION_SETTINGS);

      const savedMeals = localStorage.getItem('medtwin_demo_meals');
      setMeals(savedMeals ? JSON.parse(savedMeals) : INITIAL_MEALS);

      const savedApts = localStorage.getItem('medtwin_demo_appointments');
      setAppointments(savedApts ? JSON.parse(savedApts) : INITIAL_APPOINTMENTS);

      const savedRems = localStorage.getItem('medtwin_demo_reminders');
      setReminders(savedRems ? JSON.parse(savedRems) : INITIAL_REMINDERS);

      const savedRecs = localStorage.getItem('medtwin_demo_records');
      setMedicalRecords(savedRecs ? JSON.parse(savedRecs) : INITIAL_RECORDS);

      const savedTl = localStorage.getItem('medtwin_demo_timeline');
      setTimeline(savedTl ? JSON.parse(savedTl) : INITIAL_TIMELINE);

      const savedFm = localStorage.getItem('medtwin_demo_caregivers');
      setFamilyMembers(savedFm ? JSON.parse(savedFm) : INITIAL_FAMILY_MEMBERS);

      const savedNotes = localStorage.getItem('medtwin_demo_notifications');
      if (savedNotes) {
        setNotifications(JSON.parse(savedNotes));
      } else {
        setNotifications([
          {
            id: 'notif-1',
            userId: user.id,
            type: 'medication',
            title: 'Medication Due',
            message: 'Omega-3 Fish Oil (500mg) scheduled for 01:00 PM with lunch.',
            timestamp: '1 hour ago',
            isRead: false,
            actionUrl: 'medicines',
          },
          {
            id: 'notif-2',
            userId: user.id,
            type: 'hydration',
            title: 'Hydration Target Check',
            message: 'You are at 54% of your daily water goal. Keep up the steady intake!',
            timestamp: '2 hours ago',
            isRead: false,
            actionUrl: 'hydration',
          },
          {
            id: 'notif-3',
            userId: user.id,
            type: 'appointment',
            title: 'Upcoming Clinic Review',
            message: 'Routine health review with Dr. Sarah Jenkins in 4 days.',
            timestamp: 'Yesterday',
            isRead: true,
            actionUrl: 'appointments',
          },
        ]);
      }
    } else {
      // Authenticated real user: strictly load user's private data
      const loadUserScopedData = async () => {
        if (isSupabaseConfigured && supabase) {
          try {
            // Parallel fetch from Supabase
            const [
              { data: dbMeds },
              { data: dbLogs },
              { data: dbHyd },
              { data: dbSettings },
              { data: dbMeals },
              { data: dbApts },
              { data: dbRems },
              { data: dbRecs },
              { data: dbTl },
              { data: dbFm },
              { data: dbNotifs },
            ] = await Promise.all([
              supabase.from('medications').select('*').eq('user_id', user.id),
              supabase.from('medication_logs').select('*').eq('user_id', user.id),
              supabase.from('hydration_logs').select('*').eq('user_id', user.id),
              supabase.from('hydration_settings').select('*').eq('user_id', user.id).single(),
              supabase.from('meals').select('*').eq('user_id', user.id),
              supabase.from('appointments').select('*').eq('user_id', user.id),
              supabase.from('reminders').select('*').eq('user_id', user.id),
              supabase.from('medical_records').select('*').eq('user_id', user.id),
              supabase.from('health_timeline').select('*').eq('user_id', user.id),
              supabase.from('caregiver_relationships').select('*').eq('patient_id', user.id),
              supabase.from('notifications').select('*').eq('user_id', user.id),
            ]);

            if (dbMeds) {
              setMedicines(
                dbMeds.map(m => ({
                  id: m.id,
                  userId: m.user_id,
                  name: m.name,
                  dosage: m.dosage,
                  time: m.time,
                  frequency: m.frequency,
                  timingRule: m.timing_rule,
                  startDate: m.start_date,
                  endDate: m.end_date,
                  notes: m.notes,
                  createdAt: m.created_at,
                }))
              );
            }
            if (dbLogs) {
              setMedicationLogs(
                dbLogs.map(l => ({
                  id: l.id,
                  userId: l.user_id,
                  medicineId: l.medication_id,
                  medicineName: l.medicine_name,
                  dosage: l.dosage,
                  scheduledTime: l.scheduled_time,
                  takenAt: l.taken_at,
                  status: l.status,
                  date: l.date,
                  notes: l.notes,
                }))
              );
            }
            if (dbHyd) setHydrationLogs(dbHyd);
            if (dbSettings) {
              setHydrationSettings({
                dailyGoalMl: dbSettings.daily_goal_ml,
                glassSizeMl: dbSettings.glass_size_ml,
                customReminderIntervalHours: dbSettings.reminder_interval_hours,
              });
            }
            if (dbMeals) setMeals(dbMeals);
            if (dbApts) setAppointments(dbApts);
            if (dbRems) setReminders(dbRems);
            if (dbRecs) setMedicalRecords(dbRecs);
            if (dbTl) setTimeline(dbTl);
            if (dbFm) setFamilyMembers(dbFm);
            if (dbNotifs) setNotifications(dbNotifs);
            return;
          } catch (err) {
            console.warn('Falling back to local user-scoped storage:', err);
          }
        }

        // Local storage scoped to specific userId
        const getOrEmpty = (feat: string, def: any = []) => {
          const val = localStorage.getItem(`medtwin_user_${user.id}_${feat}`);
          return val ? JSON.parse(val) : def;
        };

        setMedicines(getOrEmpty('medicines'));
        setMedicationLogs(getOrEmpty('med_logs'));
        setHydrationLogs(getOrEmpty('hydration_logs'));
        setHydrationSettings(getOrEmpty('hydration_settings', INITIAL_HYDRATION_SETTINGS));
        setMeals(getOrEmpty('meals'));
        setAppointments(getOrEmpty('appointments'));
        setReminders(getOrEmpty('reminders'));
        setMedicalRecords(getOrEmpty('records'));
        setTimeline(getOrEmpty('timeline'));
        setFamilyMembers(getOrEmpty('caregivers'));
        setNotifications(getOrEmpty('notifications'));
      };

      loadUserScopedData();
    }
  }, [user, isDemo]);

  // Persist user-scoped data whenever states change
  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('medicines'), JSON.stringify(medicines));
  }, [medicines, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('med_logs'), JSON.stringify(medicationLogs));
  }, [medicationLogs, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('hydration_settings'), JSON.stringify(hydrationSettings));
  }, [hydrationSettings, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('hydration_logs'), JSON.stringify(hydrationLogs));
  }, [hydrationLogs, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('meals'), JSON.stringify(meals));
  }, [meals, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('appointments'), JSON.stringify(appointments));
  }, [appointments, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('reminders'), JSON.stringify(reminders));
  }, [reminders, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('records'), JSON.stringify(medicalRecords));
  }, [medicalRecords, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('timeline'), JSON.stringify(timeline));
  }, [timeline, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('caregivers'), JSON.stringify(familyMembers));
  }, [familyMembers, getUserKey, user]);

  useEffect(() => {
    if (!user) return;
    localStorage.setItem(getUserKey('notifications'), JSON.stringify(notifications));
  }, [notifications, getUserKey, user]);

  // Timeline helper
  const addTimelineEvent = (eventData: Omit<HealthTimelineEvent, 'id' | 'userId' | 'timestamp'>) => {
    const newEvent: HealthTimelineEvent = {
      ...eventData,
      id: `tl-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId,
      timestamp: new Date().toISOString(),
    };
    setTimeline(prev => [newEvent, ...prev]);

    // Async sync to Supabase if configured
    if (isSupabaseConfigured && supabase && !isDemo) {
      supabase.from('health_timeline').insert({
        user_id: userId,
        event_type: eventData.type,
        title: eventData.title,
        description: eventData.description,
        time: eventData.time,
        date: eventData.date,
        badge_color: eventData.badgeColor || 'blue',
      }).then();
    }
  };

  // Notification generator helper
  const sendNotification = (type: AppNotification['type'], title: string, message: string, actionUrl?: string) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId,
      type,
      title,
      message,
      timestamp: 'Just now',
      isRead: false,
      actionUrl,
    };
    setNotifications(prev => [newNotif, ...prev]);

    if (isSupabaseConfigured && supabase && !isDemo) {
      supabase.from('notifications').insert({
        user_id: userId,
        type,
        title,
        message,
        is_read: false,
        action_url: actionUrl,
      }).then();
    }
  };

  // Medicine Actions
  const addMedicine = (medData: Omit<Medicine, 'id' | 'userId' | 'createdAt'>) => {
    const newMedId = `med-${Date.now()}`;
    const newMed: Medicine = {
      ...medData,
      id: newMedId,
      userId,
      createdAt: new Date().toISOString(),
    };
    setMedicines(prev => [newMed, ...prev]);

    const newLog: MedicationLog = {
      id: `log-${Date.now()}`,
      userId,
      medicineId: newMedId,
      medicineName: medData.name,
      dosage: medData.dosage,
      scheduledTime: medData.time,
      status: 'Pending',
      date: getTodayDateStr(),
      notes: medData.notes,
    };
    setMedicationLogs(prev => [newLog, ...prev]);

    addTimelineEvent({
      type: 'medicine_taken',
      title: 'New Medicine Added',
      description: `Added ${medData.name} (${medData.dosage}) to daily routine`,
      time: formatCurrentTime(),
      date: getTodayDateStr(),
      badgeColor: 'teal',
    });

    sendNotification(
      'medication',
      'Medication Added',
      `${medData.name} (${medData.dosage}) added for ${medData.time}.`,
      'medicines'
    );

    if (isSupabaseConfigured && supabase && !isDemo) {
      supabase.from('medications').insert({
        user_id: userId,
        name: medData.name,
        dosage: medData.dosage,
        time: medData.time,
        frequency: medData.frequency,
        timing_rule: medData.timingRule || 'After food',
        start_date: medData.startDate,
        end_date: medData.endDate,
        notes: medData.notes,
      }).then();
    }
  };

  const updateMedicine = (updated: Medicine) => {
    setMedicines(prev => prev.map(m => (m.id === updated.id ? updated : m)));
    setMedicationLogs(prev =>
      prev.map(l => (l.medicineId === updated.id ? { ...l, medicineName: updated.name, dosage: updated.dosage } : l))
    );
  };

  const deleteMedicine = (id: string) => {
    const target = medicines.find(m => m.id === id);
    setMedicines(prev => prev.filter(m => m.id !== id));
    setMedicationLogs(prev => prev.filter(l => l.medicineId !== id));
    if (target) {
      addTimelineEvent({
        type: 'medicine_taken',
        title: 'Medicine Removed',
        description: `Removed ${target.name} from active schedule`,
        time: formatCurrentTime(),
        date: getTodayDateStr(),
        badgeColor: 'amber',
      });
    }
  };

  const markMedicationStatus = (logId: string, status: MedicationStatus, notes?: string) => {
    const currentTime = formatCurrentTime();
    setMedicationLogs(prev =>
      prev.map(log => {
        if (log.id === logId) {
          return {
            ...log,
            status,
            takenAt: status === 'Taken' ? currentTime : undefined,
            notes: notes || log.notes,
          };
        }
        return log;
      })
    );

    const targetLog = medicationLogs.find(l => l.id === logId);
    if (targetLog) {
      addTimelineEvent({
        type: status === 'Taken' ? 'medicine_taken' : 'medicine_missed',
        title: status === 'Taken' ? 'Medicine Taken' : `Medicine ${status}`,
        description: `${status === 'Taken' ? 'Recorded dose for' : 'Marked'} ${targetLog.medicineName} (${targetLog.dosage})`,
        time: currentTime,
        date: getTodayDateStr(),
        badgeColor: status === 'Taken' ? 'emerald' : 'amber',
      });

      if (status === 'Taken') {
        sendNotification(
          'medication',
          'Dose Recorded',
          `Recorded ${targetLog.medicineName} (${targetLog.dosage}) as taken.`,
          'medicines'
        );
      }
    }
  };

  // Hydration Actions
  const logWater = (amountMl: number, notes?: string) => {
    const time = formatCurrentTime();
    const today = getTodayDateStr();
    const newLog: HydrationLog = {
      id: `hyd-${Date.now()}`,
      userId,
      amountMl,
      time,
      date: today,
      timestamp: new Date().toISOString(),
      notes,
    };
    setHydrationLogs(prev => [newLog, ...prev]);

    addTimelineEvent({
      type: 'water_logged',
      title: 'Hydration Logged',
      description: `Drank ${amountMl} ml of water${notes ? ` (${notes})` : ''}`,
      time,
      date: today,
      badgeColor: 'blue',
    });

    if (isSupabaseConfigured && supabase && !isDemo) {
      supabase.from('hydration_logs').insert({
        user_id: userId,
        amount_ml: amountMl,
        time,
        date: today,
        notes,
      }).then();
    }
  };

  const updateHydrationSettings = (settings: Partial<HydrationSettings>) => {
    setHydrationSettings(prev => ({ ...prev, ...settings }));
  };

  const deleteHydrationLog = (id: string) => {
    setHydrationLogs(prev => prev.filter(h => h.id !== id));
  };

  // Meal Actions
  const addMeal = (mealData: Omit<Meal, 'id' | 'userId' | 'timestamp'>) => {
    const newMeal: Meal = {
      ...mealData,
      id: `meal-${Date.now()}`,
      userId,
      timestamp: new Date().toISOString(),
    };
    setMeals(prev => [newMeal, ...prev]);

    addTimelineEvent({
      type: 'meal_logged',
      title: `${mealData.mealType} Added`,
      description: `${mealData.name} recorded`,
      time: formatCurrentTime(),
      date: mealData.date,
      badgeColor: 'teal',
    });
  };

  const updateMeal = (updated: Meal) => {
    setMeals(prev => prev.map(m => (m.id === updated.id ? updated : m)));
  };

  const deleteMeal = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const toggleMealCompleted = (id: string) => {
    setMeals(prev =>
      prev.map(meal => {
        if (meal.id === id) {
          const nextCompleted = !meal.completed;
          if (nextCompleted) {
            addTimelineEvent({
              type: 'meal_logged',
              title: `${meal.mealType} Completed`,
              description: `Marked finished: ${meal.name}`,
              time: formatCurrentTime(),
              date: getTodayDateStr(),
              badgeColor: 'emerald',
            });
          }
          return { ...meal, completed: nextCompleted };
        }
        return meal;
      })
    );
  };

  // Appointment Actions
  const addAppointment = (aptData: Omit<Appointment, 'id' | 'userId' | 'createdAt'>) => {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      userId,
      createdAt: new Date().toISOString(),
    };
    setAppointments(prev => [newApt, ...prev]);

    addTimelineEvent({
      type: 'appointment_scheduled',
      title: 'Appointment Scheduled',
      description: `${aptData.title} with ${aptData.doctorName} on ${aptData.date}`,
      time: formatCurrentTime(),
      date: getTodayDateStr(),
      badgeColor: 'purple',
    });

    sendNotification(
      'appointment',
      'Appointment Scheduled',
      `${aptData.title} booked for ${aptData.date} at ${aptData.time}.`,
      'appointments'
    );
  };

  const updateAppointment = (updated: Appointment) => {
    setAppointments(prev => prev.map(a => (a.id === updated.id ? updated : a)));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  // Reminder Actions
  const addReminder = (remData: Omit<SmartReminder, 'id' | 'userId' | 'createdAt'>) => {
    const newReminder: SmartReminder = {
      ...remData,
      id: `rem-${Date.now()}`,
      userId,
      createdAt: new Date().toISOString(),
    };
    setReminders(prev => [newReminder, ...prev]);

    addTimelineEvent({
      type: 'reminder_completed',
      title: 'New Reminder Set',
      description: `Created reminder: "${remData.name}" for ${remData.time}`,
      time: formatCurrentTime(),
      date: getTodayDateStr(),
      badgeColor: 'teal',
    });
  };

  const updateReminder = (updated: SmartReminder) => {
    setReminders(prev => prev.map(r => (r.id === updated.id ? updated : r)));
  };

  const deleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const toggleReminderStatus = (id: string) => {
    const today = getTodayDateStr();
    setReminders(prev =>
      prev.map(rem => {
        if (rem.id === id) {
          const nextStatus = rem.status === 'Completed' ? 'Pending' : 'Completed';
          if (nextStatus === 'Completed') {
            addTimelineEvent({
              type: 'reminder_completed',
              title: 'Reminder Completed',
              description: `Marked completed: "${rem.name}"`,
              time: formatCurrentTime(),
              date: today,
              badgeColor: 'purple',
            });
          }
          return {
            ...rem,
            status: nextStatus,
            lastCompletedDate: nextStatus === 'Completed' ? today : rem.lastCompletedDate,
          };
        }
        return rem;
      })
    );
  };

  // Medical Record Actions
  const addMedicalRecord = (recordData: Omit<MedicalRecord, 'id' | 'userId'>) => {
    const newRecord: MedicalRecord = {
      ...recordData,
      id: `rec-${Date.now()}`,
      userId,
    };
    setMedicalRecords(prev => [newRecord, ...prev]);

    addTimelineEvent({
      type: 'record_uploaded',
      title: 'Medical Record Uploaded',
      description: `Stored document: ${recordData.fileName} (${recordData.category})`,
      time: formatCurrentTime(),
      date: getTodayDateStr(),
      badgeColor: 'blue',
    });
  };

  const deleteMedicalRecord = (id: string) => {
    setMedicalRecords(prev => prev.filter(r => r.id !== id));
  };

  // Caregiver / Family Actions
  const addFamilyMember = (memberData: Omit<FamilyMember, 'id' | 'userId' | 'joinedDate'>) => {
    const newMember: FamilyMember = {
      ...memberData,
      id: `fm-${Date.now()}`,
      userId,
      joinedDate: getTodayDateStr(),
    };
    setFamilyMembers(prev => [newMember, ...prev]);

    addTimelineEvent({
      type: 'caregiver_invited',
      title: 'Caregiver Invited',
      description: `Granted authorized routine access to ${memberData.name} (${memberData.relationship})`,
      time: formatCurrentTime(),
      date: getTodayDateStr(),
      badgeColor: 'teal',
    });

    sendNotification(
      'caregiver',
      'Caregiver Access Granted',
      `${memberData.name} was added with customized viewing permissions.`,
      'family'
    );
  };

  const updateFamilyPermissions = (id: string, permissions: CaregiverPermissions) => {
    setFamilyMembers(prev =>
      prev.map(fm => (fm.id === id ? { ...fm, permissions } : fm))
    );
  };

  const revokeFamilyMember = (id: string) => {
    setFamilyMembers(prev =>
      prev.map(fm => (fm.id === id ? { ...fm, status: 'Revoked' } : fm))
    );
  };

  // Notification Actions
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Reset to initial demo dataset (only impacts demo mode)
  const resetToDemoData = () => {
    setMedicines(INITIAL_MEDICINES);
    setMedicationLogs(INITIAL_MEDICATION_LOGS);
    setHydrationSettings(INITIAL_HYDRATION_SETTINGS);
    setHydrationLogs(INITIAL_HYDRATION_LOGS);
    setMeals(INITIAL_MEALS);
    setAppointments(INITIAL_APPOINTMENTS);
    setReminders(INITIAL_REMINDERS);
    setMedicalRecords(INITIAL_RECORDS);
    setTimeline(INITIAL_TIMELINE);
    setFamilyMembers(INITIAL_FAMILY_MEMBERS);
    setNotifications([]);

    if (isDemo) {
      localStorage.removeItem('medtwin_demo_medicines');
      localStorage.removeItem('medtwin_demo_med_logs');
      localStorage.removeItem('medtwin_demo_hydration_logs');
      localStorage.removeItem('medtwin_demo_hydration_settings');
      localStorage.removeItem('medtwin_demo_meals');
      localStorage.removeItem('medtwin_demo_appointments');
      localStorage.removeItem('medtwin_demo_reminders');
      localStorage.removeItem('medtwin_demo_records');
      localStorage.removeItem('medtwin_demo_timeline');
      localStorage.removeItem('medtwin_demo_caregivers');
      localStorage.removeItem('medtwin_demo_notifications');
    }
  };

  // Computed Values
  const today = getTodayDateStr();

  const todayWaterTotalMl = hydrationLogs
    .filter(log => log.date === today)
    .reduce((sum, item) => sum + item.amountMl, 0);

  const todayWaterGoalMl = hydrationSettings.dailyGoalMl;
  const todayWaterPercentage = Math.min(
    100,
    Math.round((todayWaterTotalMl / (todayWaterGoalMl || 2500)) * 100)
  );

  const todayMedLogs = medicationLogs.filter(log => log.date === today);
  const todayMedicinesTotal = todayMedLogs.length || medicines.length;
  const todayMedicinesTaken = todayMedLogs.filter(l => l.status === 'Taken').length;

  const todayMeals = meals.filter(m => m.date === today);
  const todayMealsTotal = todayMeals.length;
  const todayMealsCompleted = todayMeals.filter(m => m.completed).length;

  const pendingRemindersCount = reminders.filter(r => r.status === 'Pending').length;

  const upcomingApts = appointments
    .filter(a => a.status === 'Upcoming')
    .sort((a, b) => new Date(`${a.date}T12:00:00`).getTime() - new Date(`${b.date}T12:00:00`).getTime());
  const nextAppointment = upcomingApts.length > 0 ? upcomingApts[0] : null;

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  return (
    <HealthDataContext.Provider
      value={{
        medicines,
        medicationLogs,
        hydrationSettings,
        hydrationLogs,
        meals,
        appointments,
        reminders,
        medicalRecords,
        timeline,
        familyMembers,
        notifications,

        todayWaterTotalMl,
        todayWaterGoalMl,
        todayWaterPercentage,
        todayMedicinesTotal,
        todayMedicinesTaken,
        todayMealsCompleted,
        todayMealsTotal,
        pendingRemindersCount,
        nextAppointment,
        unreadNotificationsCount,

        addMedicine,
        updateMedicine,
        deleteMedicine,
        markMedicationStatus,

        logWater,
        updateHydrationSettings,
        deleteHydrationLog,

        addMeal,
        updateMeal,
        deleteMeal,
        toggleMealCompleted,

        addAppointment,
        updateAppointment,
        deleteAppointment,

        addReminder,
        updateReminder,
        deleteReminder,
        toggleReminderStatus,

        addMedicalRecord,
        deleteMedicalRecord,

        addFamilyMember,
        updateFamilyPermissions,
        revokeFamilyMember,

        markNotificationAsRead,
        markAllNotificationsAsRead,
        deleteNotification,

        addTimelineEvent,
        resetToDemoData,
      }}
    >
      {children}
    </HealthDataContext.Provider>
  );
};

export const useHealthData = () => {
  const context = useContext(HealthDataContext);
  if (!context) {
    throw new Error('useHealthData must be used within a HealthDataProvider');
  }
  return context;
};
