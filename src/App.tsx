import React, { useState } from 'react';
import type { ActiveNavPage } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { HealthDataProvider } from './context/HealthDataContext';
import { DisclaimerBanner } from './components/layout/DisclaimerBanner';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { Header } from './components/layout/Header';
import { QuickActionModal } from './components/common/QuickActionModal';

// Pages
import { DashboardPage } from './components/pages/DashboardPage';
import { HealthTwinPage } from './components/pages/HealthTwinPage';
import { WellnessSignalsPage } from './components/pages/WellnessSignalsPage';
import { HealthPatternsPage } from './components/pages/HealthPatternsPage';
import { EmergencyPage } from './components/pages/EmergencyPage';
import { RemindersPage } from './components/pages/RemindersPage';
import { MedicinesPage } from './components/pages/MedicinesPage';
import { HydrationPage } from './components/pages/HydrationPage';
import { MealsPage } from './components/pages/MealsPage';
import { AppointmentsPage } from './components/pages/AppointmentsPage';
import { MedicalRecordsPage } from './components/pages/MedicalRecordsPage';
import { TimelinePage } from './components/pages/TimelinePage';
import { InsightsPage } from './components/pages/InsightsPage';
import { AIAssistantPage } from './components/pages/AIAssistantPage';
import { FamilyCarePage } from './components/pages/FamilyCarePage';
import { ProfilePage } from './components/pages/ProfilePage';
import { AuthPage } from './components/pages/AuthPage';

const MainApp: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activePage, setActivePage] = useState<ActiveNavPage>('dashboard');
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [quickActionInitialTab, setQuickActionInitialTab] = useState<
    'menu' | 'medicine' | 'water' | 'meal' | 'appointment' | 'record'
  >('menu');

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen" style={{ background: '#F8FAFC' }}>
        <AuthPage />
      </div>
    );
  }

  const handleOpenQuickAction = (
    tab: 'medicine' | 'water' | 'meal' | 'appointment' | 'record' = 'medicine'
  ) => {
    setQuickActionInitialTab(tab);
    setIsQuickActionOpen(true);
  };

  const handleOpenGeneralQuickAction = () => {
    setQuickActionInitialTab('menu');
    setIsQuickActionOpen(true);
  };

  return (
    <div
      className="min-h-screen font-sans antialiased flex flex-col"
      style={{ background: '#F8FAFC' }}
    >
      {/* Top disclaimer banner */}
      <DisclaimerBanner />

      <div className="flex flex-1 min-h-0">
        {/* Desktop Sidebar */}
        <Sidebar
          activePage={activePage}
          onNavigate={page => setActivePage(page)}
          onOpenQuickAction={handleOpenGeneralQuickAction}
        />

        {/* Main content column */}
        <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
          {/* Mobile top bar */}
          <MobileNav
            activePage={activePage}
            onNavigate={page => setActivePage(page)}
            onOpenQuickAction={handleOpenGeneralQuickAction}
          />

          {/* Desktop header */}
          <div className="hidden lg:block">
            <Header
              onOpenQuickAction={handleOpenGeneralQuickAction}
              onNavigate={page => setActivePage(page)}
            />
          </div>

          {/* Page content */}
          <main className="flex-1 overflow-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {activePage === 'dashboard' && (
                <DashboardPage
                  onNavigate={page => setActivePage(page)}
                  onOpenQuickAction={handleOpenQuickAction}
                />
              )}
              {activePage === 'health-twin' && (
                <HealthTwinPage onNavigate={page => setActivePage(page)} />
              )}
              {activePage === 'wellness-signals' && <WellnessSignalsPage />}
              {activePage === 'health-patterns' && <HealthPatternsPage />}
              {activePage === 'emergency' && <EmergencyPage />}
              {activePage === 'reminders' && <RemindersPage />}
              {activePage === 'medicines' && <MedicinesPage />}
              {activePage === 'hydration' && <HydrationPage />}
              {activePage === 'meals' && <MealsPage />}
              {activePage === 'appointments' && <AppointmentsPage />}
              {activePage === 'records' && <MedicalRecordsPage />}
              {activePage === 'timeline' && <TimelinePage />}
              {activePage === 'insights' && <InsightsPage />}
              {activePage === 'ai-assistant' && <AIAssistantPage />}
              {activePage === 'family' && <FamilyCarePage />}
              {activePage === 'profile' && <ProfilePage />}
            </div>
          </main>
        </div>
      </div>

      {/* Global Quick Action Modal */}
      <QuickActionModal
        isOpen={isQuickActionOpen}
        onClose={() => setIsQuickActionOpen(false)}
        initialTab={quickActionInitialTab}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <HealthDataProvider>
        <MainApp />
      </HealthDataProvider>
    </AuthProvider>
  );
}

export default App;
