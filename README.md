# MedTwin AI — AI-Powered Preventive Healthcare Companion

> **Tagline:** Predict. Prevent. Personalize.  
> **Project Context:** College HealthTech Prototype / Hackathon MVP

---

## 🌟 Overview

**MedTwin AI** is a functional, responsive web application prototype designed as a personal preventive healthcare companion. It bridges the gap between clinical doctor visits and everyday wellness routines by helping users track medications, hydration, nutrition, medical appointments, and health documents—all while providing an AI assistant grounded in the user's personal logged data.

### 🛡️ Ethical HealthTech Notice
MedTwin AI is an **AI-powered preventive wellness companion** and **NOT** a clinical diagnostic tool or emergency triage service:
- It **does not** claim to replace doctors or clinical consultations.
- It **does not** provide medical diagnoses or prescribe medications.
- It **does not** alter medication dosages.
- It **does not** invent fake vital signs or clinical laboratory results.
- All sample data provided for demonstration is **clearly labeled as demo data**.

---

## 🚀 Key Features & Modules

1. **Personalized Dashboard**
   - Live welcome message and formatted current date.
   - Today's medication schedule with adherence status.
   - User-defined hydration progress tracker with interactive progress bar.
   - Daily meal and routine status (Breakfast, Lunch, Dinner, Snacks).
   - Upcoming doctor consultation card.
   - **Today's Health Journey**: Chronological feed of actions taken today.
   - **Quick Action Bar**: One-click logging for Medicine, Water, Meals, Appointments, and Records.

2. **Smart Reminder Center**
   - Multi-category reminder management: Medicines, Hydration, Meals, Appointments, and Custom routines.
   - Tab filters for Pending and Completed reminders.
   - Create, edit, delete, and mark completed with auto-timeline sync.

3. **My Medicines**
   - Active medications and vitamin supplements library.
   - Dosage, scheduled time, frequency, timing rule (*After food, Before food, With water, At bedtime*), start date, and end date.
   - Daily adherence log with status labels: **Taken**, **Pending**, and **Missed**.
   - Strict safety disclaimers against medication self-alteration.

4. **Hydration Tracker**
   - User-customizable daily water target (default: 2500 ml).
   - Preset quick-log amounts (250ml glass, 350ml travel mug, 500ml bottle, 750ml flask) + custom volume input.
   - Interactive progress bar and remaining fluid volume indicator.
   - Today's hydration entries log with deletion support.

5. **Meals & Routines**
   - Categorized by **Breakfast**, **Lunch**, **Dinner**, and **Snacks**.
   - Record meal description, time, notes, and consumed status.
   - Clear non-dietary tracking disclaimer.

6. **Appointments Manager**
   - Dedicated views for **Upcoming** and **Past / Completed** visits.
   - Physician name, specialty, appointment purpose, date, time, location, and prep notes.
   - 24-hour reminder alert toggle and visit completion confirmation.

7. **Medical Records Vault**
   - Organize documents across **Lab reports**, **Prescriptions**, **Medical documents**, and **Other health files**.
   - Private and user-isolated.
   - Upload, preview inspector modal, file download, and delete.
   - Sample files identified with clear demo badges.

8. **Health Timeline**
   - Chronological health activity stream grouped by date.
   - Filterable by Medicines, Hydration, Meals, Appointments, Records, and Reminders.
   - Support for logging custom wellness events and routine milestones.

9. **Routine Insights**
   - Grounded strictly in logged user activities.
   - Neutral observation metrics: Medication routine completion %, Hydration consistency, and Reminders completed.
   - 7-day weekly activity visualization chart.
   - No clinical diagnoses or speculative disease predictions.

10. **MedTwin AI Assistant**
    - Context-aware chatbot that queries your active health state.
    - Answers questions like:
      - *"What medicines do I have today?"*
      - *"When is my next appointment?"*
      - *"How much water have I logged today?"*
      - *"What reminders are pending?"*
      - *"Show my recent health records"*
      - *"Summarize my recent routine activity"*
    - Includes instant quick-prompt chips.
    - **Strict safety guardrails**: Automatically flags emergency symptoms or diagnostic inquiries and directs users to licensed medical professionals or emergency services.

11. **Family Care & Caregivers**
    - Granular, permission-based sharing for family members, caregivers, or doctors.
    - Specific toggle permissions for:
      - Medication Reminders
      - Appointment Information
      - Routine Progress
      - Selected Health Records
    - Revoke or adjust access at any time.

12. **Profile & Settings**
    - User name, basic health profile (blood group, age, allergies).
    - Emergency contact name and phone number.
    - Notification preferences toggles.
    - **One-Click Demo Data Reset** button to seamlessly reset the app during live demonstrations.
    - Local storage / Supabase backend status indicator.

13. **Authentication**
    - **One-Click Demo Sign In**: Instant entry prefilled with college demo user *Alex Rivera*.
    - Standard Sign Up and Sign In forms with input validation.

---

## 🛠️ Technology Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS, Lucide React (accessible healthcare icons)
- **State Management:** React Context (`AuthContext`, `HealthDataContext`) with LocalStorage reactivity
- **Database / Backend:** Supabase ready (`@supabase/supabase-js`, `supabase_schema.sql` with PostgreSQL Row-Level Security)
- **Mobile Support:** PWA-ready (`manifest.json`, responsive drawer, bottom navigation)

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation & Run

1. Clone or open the project directory:
   ```bash
   cd dataorbit
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. Build production bundle:
   ```bash
   npm run build
   ```

---

## 🗄️ Supabase Cloud Integration (Optional)

The application operates out-of-the-box in **Local Offline Mode** with persistent browser storage. To connect your live Supabase cloud database:

1. Create a project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase dashboard and run the provided [`supabase_schema.sql`](./supabase_schema.sql) script. It sets up all tables and Row Level Security (RLS) policies.
3. Create a `.env` file in the project root:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
4. Restart the dev server (`npm run dev`). MedTwin AI will automatically detect the configuration and connect to Supabase!

---

## 📜 Presentation & Hackathon Demonstration Tips

1. **Start at Login:** Click **"Launch Demo (Alex Rivera)"** to immediately enter the populated app without typing.
2. **Show Dashboard:** Point out "Today's Health Journey", today's medication schedule, and hydration progress bar.
3. **Trigger Quick Action:** Click **"Log Water"** on the dashboard, add 250ml, and notice the instant progress update across Dashboard, Timeline, and Insights.
4. **Demonstrate AI Assistant:** Open **"MedTwin AI Assistant"** and click *"What medicines do I have today?"* or *"When is my next appointment?"* to showcase context-aware data extraction. Ask about symptoms to highlight medical safety guardrails.
5. **Demonstrate Caregiver Sharing:** Navigate to **"Family Care"** to show granular permissions where parents or caregivers can see medication reminders without exposing confidential records.
6. **Reset Anytime:** If you want to demonstrate a clean run again, go to **Profile / Settings** or the sidebar badge and click **"Reset"**.
