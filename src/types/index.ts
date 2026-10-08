export type UserRole = 'patient' | 'caregiver' | 'demo_user';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  dob?: string; // YYYY-MM-DD
  age?: number;
  gender?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation?: string;
  bloodGroup?: string;
  allergies?: string[];
  existingConditions?: string[];
  currentMedicationsSummary?: string;
  optionalHealthNotes?: string;
  notificationPreferences: {
    medicineAlerts: boolean;
    hydrationPings: boolean;
    mealReminders: boolean;
    appointmentAlerts: boolean;
    caregiverAlerts: boolean;
    weeklyEmailDigest: boolean;
  };
  themePreference: 'light' | 'system';
  isDemoUser: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type MedicationStatus = 'Taken' | 'Pending' | 'Missed';

export interface Medicine {
  id: string;
  userId: string;
  name: string;
  dosage: string;
  time: string; // e.g. "08:30 AM"
  frequency: string; // "Once daily", "Twice daily", "As needed", etc.
  startDate: string; // YYYY-MM-DD
  endDate?: string;
  notes?: string;
  timingRule?: 'Before food' | 'After food' | 'With water' | 'At bedtime';
  isArchived?: boolean;
  createdAt: string;
}

export interface MedicationLog {
  id: string;
  userId: string;
  medicineId: string;
  medicineName: string;
  dosage: string;
  scheduledTime: string;
  takenAt?: string;
  status: MedicationStatus;
  date: string; // YYYY-MM-DD
  notes?: string;
}

export interface HydrationLog {
  id: string;
  userId: string;
  amountMl: number;
  time: string; // "10:30 AM"
  date: string; // YYYY-MM-DD
  timestamp: string;
  notes?: string;
}

export interface HydrationSettings {
  dailyGoalMl: number;
  glassSizeMl: number;
  customReminderIntervalHours: number;
}

export type MealCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';

export interface Meal {
  id: string;
  userId: string;
  mealType: MealCategory;
  name: string;
  time: string;
  date: string;
  completed: boolean;
  notes?: string;
  timestamp: string;
}

export type AppointmentStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  userId: string;
  doctorName: string;
  specialty?: string;
  clinicHospital?: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // "11:00 AM"
  location: string;
  notes?: string;
  status: AppointmentStatus;
  reminderEnabled: boolean;
  reminderLeadHours?: number;
  createdAt: string;
}

export type ReminderCategory = 'Medicines' | 'Hydration' | 'Meals' | 'Appointments' | 'Custom routines';
export type ReminderFrequency = 'Daily' | 'Weekdays' | 'Weekends' | 'Every 2 Hours' | 'Once';
export type ReminderStatus = 'Pending' | 'Completed';

export interface SmartReminder {
  id: string;
  userId: string;
  name: string;
  category: ReminderCategory;
  time: string;
  frequency: ReminderFrequency;
  status: ReminderStatus;
  notes?: string;
  lastCompletedDate?: string;
  createdAt: string;
}

export type RecordCategory = 'Lab reports' | 'Prescriptions' | 'Medical documents' | 'Other health files';

export interface MedicalRecord {
  id: string;
  userId: string;
  fileName: string;
  fileType: string;
  category: RecordCategory;
  uploadDate: string;
  fileSize: string;
  notes?: string;
  fileData?: string;
  isSampleRecord?: boolean;
}

export type TimelineEventType = 
  | 'medicine_taken'
  | 'medicine_missed'
  | 'water_logged'
  | 'meal_logged'
  | 'appointment_scheduled'
  | 'appointment_completed'
  | 'record_uploaded'
  | 'reminder_completed'
  | 'routine_logged'
  | 'caregiver_invited'
  | 'profile_updated';

export interface HealthTimelineEvent {
  id: string;
  userId: string;
  type: TimelineEventType;
  title: string;
  description: string;
  time: string;
  date: string;
  timestamp: string;
  badgeColor?: 'blue' | 'teal' | 'emerald' | 'amber' | 'purple';
}

export interface CaregiverPermissions {
  medicationReminders: boolean;
  appointmentInformation: boolean;
  hydrationStatus: boolean;
  selectedHealthRecords: boolean;
}

export interface FamilyMember {
  id: string;
  userId: string;
  name: string;
  relationship: 'Parent' | 'Spouse' | 'Child' | 'Caregiver' | 'Doctor' | 'Guardian';
  email: string;
  phone?: string;
  status: 'Active' | 'Pending Invite' | 'Revoked';
  permissions: CaregiverPermissions;
  joinedDate: string;
}

export type NotificationType = 'medication' | 'hydration' | 'appointment' | 'caregiver' | 'system';

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
  dataReferences?: {
    type: string;
    summary: string;
  }[];
  isMedicalAdviceDisclaimer?: boolean;
}

export type ActiveNavPage = 
  | 'dashboard'
  | 'health-twin'
  | 'wellness-signals'
  | 'health-patterns'
  | 'reminders'
  | 'medicines'
  | 'hydration'
  | 'meals'
  | 'appointments'
  | 'records'
  | 'timeline'
  | 'insights'
  | 'ai-assistant'
  | 'family'
  | 'emergency'
  | 'profile';
