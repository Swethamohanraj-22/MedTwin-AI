import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserProfile } from '../types';
import { INITIAL_USER } from '../lib/demoData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  isLoading: boolean;
  loginAsDemo: () => void;
  loginWithCredentials: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signupWithCredentials: (name: string, email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_SESSION_KEY = 'medtwin_current_session';
const ACCOUNTS_DB_KEY = 'medtwin_registered_accounts';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize session on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          // Check live Supabase session
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            // Fetch user profile from Supabase profiles table
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              const mappedUser: UserProfile = {
                id: profile.id,
                email: profile.email,
                fullName: profile.full_name,
                dob: profile.dob,
                age: profile.age,
                gender: profile.gender,
                emergencyContactName: profile.emergency_contact_name,
                emergencyContactPhone: profile.emergency_contact_phone,
                emergencyContactRelation: profile.emergency_contact_relation,
                bloodGroup: profile.blood_group,
                allergies: profile.allergies || [],
                existingConditions: profile.existing_conditions || [],
                currentMedicationsSummary: profile.current_medications_summary,
                optionalHealthNotes: profile.optional_health_notes,
                notificationPreferences: profile.notification_preferences || {
                  medicineAlerts: true,
                  hydrationPings: true,
                  mealReminders: true,
                  appointmentAlerts: true,
                  caregiverAlerts: true,
                  weeklyEmailDigest: false,
                },
                themePreference: 'light',
                isDemoUser: false,
                createdAt: profile.created_at,
              };
              setUser(mappedUser);
              setIsDemoMode(false);
              setIsLoading(false);
              return;
            }
          }
        }

        // Local storage session check
        const savedSession = localStorage.getItem(USER_SESSION_KEY);
        if (savedSession) {
          const parsed = JSON.parse(savedSession);
          setUser(parsed);
          setIsDemoMode(Boolean(parsed.isDemoUser));
        } else {
          // Default to null so real authentication or demo launch is requested
          setUser(null);
          setIsDemoMode(false);
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();

    // Listen to Supabase auth events if configured
    if (isSupabaseConfigured && supabase) {
      const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_OUT' || !session) {
          setUser(null);
          setIsDemoMode(false);
          localStorage.removeItem(USER_SESSION_KEY);
        }
      });
      return () => {
        authListener.subscription.unsubscribe();
      };
    }
  }, []);

  // Sync session changes to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_SESSION_KEY);
    }
  }, [user]);

  // Fast One-Click Demo Mode for Hackathon Presentations
  const loginAsDemo = () => {
    setUser(INITIAL_USER);
    setIsDemoMode(true);
  };

  // Login with Credentials
  const loginWithCredentials = async (
    email: string,
    pass: string
  ): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Supabase Auth if connected
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: pass,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        const newUser: UserProfile = {
          id: data.user.id,
          email: cleanEmail,
          fullName: profile?.full_name || cleanEmail.split('@')[0],
          dob: profile?.dob,
          age: profile?.age,
          emergencyContactName: profile?.emergency_contact_name || 'Not provided',
          emergencyContactPhone: profile?.emergency_contact_phone || 'Not provided',
          emergencyContactRelation: profile?.emergency_contact_relation || 'Family',
          bloodGroup: profile?.blood_group,
          allergies: profile?.allergies || [],
          existingConditions: profile?.existing_conditions || [],
          notificationPreferences: profile?.notification_preferences || {
            medicineAlerts: true,
            hydrationPings: true,
            mealReminders: true,
            appointmentAlerts: true,
            caregiverAlerts: true,
            weeklyEmailDigest: false,
          },
          themePreference: 'light',
          isDemoUser: false,
          createdAt: data.user.created_at,
        };

        setUser(newUser);
        setIsDemoMode(false);
        return { success: true };
      }
    }

    // 2. Local isolated accounts database
    try {
      const accountsJson = localStorage.getItem(ACCOUNTS_DB_KEY);
      const accounts: Array<{ email: string; pass: string; profile: UserProfile }> = accountsJson
        ? JSON.parse(accountsJson)
        : [];

      const found = accounts.find(a => a.email.toLowerCase() === cleanEmail);
      if (!found) {
        return {
          success: false,
          error: 'No account found with this email. Please check your credentials or create an account.',
        };
      }

      if (found.pass !== pass) {
        return { success: false, error: 'Incorrect password. Please try again.' };
      }

      setUser(found.profile);
      setIsDemoMode(false);
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to access local user credentials.' };
    }
  };

  // Sign up with Credentials
  const signupWithCredentials = async (
    name: string,
    email: string,
    pass: string
  ): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (pass.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' };
    }

    // 1. Supabase Auth if connected
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password: pass,
        options: {
          data: {
            full_name: cleanName,
          },
        },
      });

      if (error) {
        return { success: false, error: error.message };
      }

      if (data.user) {
        const newUser: UserProfile = {
          id: data.user.id,
          email: cleanEmail,
          fullName: cleanName,
          emergencyContactName: 'Not set yet',
          emergencyContactPhone: 'Not set yet',
          emergencyContactRelation: 'Family',
          bloodGroup: 'Unspecified',
          allergies: [],
          existingConditions: [],
          notificationPreferences: {
            medicineAlerts: true,
            hydrationPings: true,
            mealReminders: true,
            appointmentAlerts: true,
            caregiverAlerts: true,
            weeklyEmailDigest: false,
          },
          themePreference: 'light',
          isDemoUser: false,
          createdAt: new Date().toISOString(),
        };

        setUser(newUser);
        setIsDemoMode(false);
        return { success: true };
      }
    }

    // 2. Local isolated accounts database
    try {
      const accountsJson = localStorage.getItem(ACCOUNTS_DB_KEY);
      const accounts: Array<{ email: string; pass: string; profile: UserProfile }> = accountsJson
        ? JSON.parse(accountsJson)
        : [];

      if (accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
        return { success: false, error: 'An account with this email already exists. Please log in.' };
      }

      const userId = `usr-${Date.now()}`;
      const newProfile: UserProfile = {
        id: userId,
        email: cleanEmail,
        fullName: cleanName,
        emergencyContactName: 'Not set yet',
        emergencyContactPhone: 'Not set yet',
        emergencyContactRelation: 'Family',
        bloodGroup: 'Unspecified',
        allergies: [],
        existingConditions: [],
        currentMedicationsSummary: '',
        notificationPreferences: {
          medicineAlerts: true,
          hydrationPings: true,
          mealReminders: true,
          appointmentAlerts: true,
          caregiverAlerts: true,
          weeklyEmailDigest: false,
        },
        themePreference: 'light',
        isDemoUser: false,
        createdAt: new Date().toISOString(),
      };

      accounts.push({ email: cleanEmail, pass, profile: newProfile });
      localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(accounts));

      setUser(newProfile);
      setIsDemoMode(false);
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to create user account.' };
    }
  };

  // Reset / Forgot Password
  const resetPassword = async (
    email: string
  ): Promise<{ success: boolean; message: string; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: window.location.origin,
      });

      if (error) {
        return { success: false, message: '', error: error.message };
      }

      return {
        success: true,
        message: 'Password reset link sent! Check your email inbox for instructions.',
      };
    }

    // Local mode password reset simulation
    const accountsJson = localStorage.getItem(ACCOUNTS_DB_KEY);
    const accounts: Array<{ email: string; pass: string; profile: UserProfile }> = accountsJson
      ? JSON.parse(accountsJson)
      : [];

    const found = accounts.find(a => a.email.toLowerCase() === cleanEmail);
    if (!found && cleanEmail !== INITIAL_USER.email) {
      return {
        success: false,
        message: '',
        error: 'No account registered with that email address.',
      };
    }

    return {
      success: true,
      message: `Password reset instructions sent to ${cleanEmail}. In local demo mode, you can sign in directly or re-register.`,
    };
  };

  // Logout
  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setIsDemoMode(false);
    localStorage.removeItem(USER_SESSION_KEY);
  };

  // Update Profile
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
    setUser(updatedUser);

    // Sync to Supabase if configured and not demo user
    if (isSupabaseConfigured && supabase && !user.isDemoUser) {
      await supabase.from('profiles').upsert({
        id: user.id,
        email: updatedUser.email,
        full_name: updatedUser.fullName,
        dob: updatedUser.dob,
        age: updatedUser.age,
        gender: updatedUser.gender,
        emergency_contact_name: updatedUser.emergencyContactName,
        emergency_contact_phone: updatedUser.emergencyContactPhone,
        emergency_contact_relation: updatedUser.emergencyContactRelation,
        blood_group: updatedUser.bloodGroup,
        allergies: updatedUser.allergies,
        existing_conditions: updatedUser.existingConditions,
        current_medications_summary: updatedUser.currentMedicationsSummary,
        optional_health_notes: updatedUser.optionalHealthNotes,
        notification_preferences: updatedUser.notificationPreferences,
        updated_at: new Date().toISOString(),
      });
    }

    // Sync to local registered accounts
    try {
      const accountsJson = localStorage.getItem(ACCOUNTS_DB_KEY);
      if (accountsJson) {
        const accounts: Array<{ email: string; pass: string; profile: UserProfile }> = JSON.parse(accountsJson);
        const idx = accounts.findIndex(a => a.email.toLowerCase() === user.email.toLowerCase());
        if (idx !== -1) {
          accounts[idx].profile = updatedUser;
          localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(accounts));
        }
      }
    } catch (err) {
      console.error('Failed to sync updated profile to local account DB:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isDemoMode,
        isLoading,
        loginAsDemo,
        loginWithCredentials,
        signupWithCredentials,
        resetPassword,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
