# CampusWatch - Project Implementation Plan & Design System

This document outlines the step-by-step implementation plan for CampusWatch, ensuring a structured development process. It also details the visual language, color palette, and animation guidelines.

## 1. Design System & Aesthetics
We will use a **Premium Modern** aesthetic, focusing on clean lines, glassmorphism, readability, and vibrant accents to create a trustworthy and engaging platform.

### 1.1 Color Palette
We will use a sophisticated palette that balances institutional trust with modern vibrancy.
-   **Primary (Brand):** `#4F46E5` (Indigo 600) - For primary actions, buttons, and active states.
-   **Secondary (Accent):** `#EC4899` (Pink 500) - For highlights, urgency indicators, and gradients.
-   **Success:** `#10B981` (Emerald 500) - For resolved status and confirmations.
-   **Warning:** `#F59E0B` (Amber 500) - For pending/in-progress items.
-   **Danger/Urgent:** `#EF4444` (Red 500) - For high urgency, errors, and overdue warnings.
-   **Background (Light):** `#F3F4F6` (Gray 100) - Main app background.
-   **Surface (Light):** `#FFFFFF` (White) - Cards, modals, sidebars.
-   **Text (Primary):** `#111827` (Gray 900) - Headlines, main text.
-   **Text (Secondary):** `#6B7280` (Gray 500) - Subtitles, metadata.
-   **Glass Effect:** `rgba(255, 255, 255, 0.7)` with `backdrop-filter: blur(10px)`.

### 1.2 Typography
-   **Font Family:** `Inter` or `Outfit` (Modern Sans-Serif).
-   **Headings:** Bold, letter-spacing -0.02em (tight).
-   **Body:** Regular/Medium, comprehensive readability.

### 1.3 Styling Principles (CSS/Tailwind)
-   **Glassmorphism:** Use translucent backgrounds for floating elements (navbars, modals) to add depth.
-   **Soft Shadows:** Colored shadows for primary buttons (e.g., `shadow-indigo-500/50`) to create a glow effect.
-   **Rounded Corners:** Generous border-radius (`rounded-xl` or `rounded-2xl`) for a friendly, modern feel.
-   **Gradients:** Subtle background gradients for headers or hero sections to avoid flat designs.

### 1.4 Animations (Framer Motion)
-   **Page Transitions:** Smooth fade-in and slide-up for every page route. (Duration: 0.3s).
-   **Hover Effects:** Cards lift up (`scale: 1.02`) and cast deeper shadows on hover. Buttons brighten.
-   **Micro-interactions:** 
    -   Heart/Upvote animation (pop effect).
    -   Status badge pulses for "Urgent" items.
    -   Complaint submission success checkmark animation.
-   **Start-up:** Staggered list items appearing one by one on dashboards.

---

## 2. Implementation Phases
We will build the application in distinct phases to ensure stability and logical progression.

### Phase 1: Setup & Foundation (Hours 1-2)
**Goal:** Initialize the project, set up routing, design system, and mock authentication context.
1.  **Project Initialization:** Create Vite + React project. Install TailwindCSS, Framer Motion, React Router, Lucide React (Icons).
2.  **Design System Config:** Configure Tailwind `tailwind.config.js` with custom colors and fonts.
3.  **Basic Layout:** Create `MainLayout` (Navbar, Sidebar for desktop, Bottom Nav for mobile).
4.  **Mock Authentication:** Create `AuthContext` to manage `user` state (Student, Committee, Admin) using dummy data.
5.  **Page Shells:** Create empty placeholder pages for `Home`, `Login`, `Dashboard`, `ComplaintDetails`.
6.  **Routing:** Set up `react-router-dom` with private routes based on roles.

### Phase 2: User Authentication & Landing Page (Hours 2-3)
**Goal:** Create a stunning first impression and robust login flow.
1.  **Landing Page:** Build a high-converting landing page with:
    -   Hero section explaining the mission.
    -   "Live Stats" ticker (e.g., "120 Complaints Resolved").
    -   Clear entry points for Student, Committee, Admin.
2.  **Login Component:** A shared, beautiful login form that adapts based on the selected role type.
3.  **Role Simulation:** Ensure the "Login" button correctly sets the mock user in `AuthContext` and redirects to the correct dashboard.

### Phase 3: Student Dashboard & Complaint Submission (Hours 3-5)
**Goal:** Enable students to view and submit complaints.
1.  **Student Dashboard:**
    -   Tabs: "My Complaints", "Public Feed".
    -   Complaint Card Component: Displays title, category, status badge, upvote count.
    -   Floating Action Button (FAB) for "New Complaint".
2.  **Complaint Form:**
    -   Fields: Title, Description, Category (Dropdown), Department (Conditional), Connectivity (Public/Private toggle), Location.
    -   Mock Image Upload: UI for selecting a file (visual only).
    -   Success Animation triggering on submission.
3.  **Public Feed:** List view of all public confirmed complaints from `mockData`.

### Phase 4: Data Interaction & Logic (Upvotes/Status) (Hours 5-7)
**Goal:** Implement the core interaction loop (Upvotes -> Urgency).
1.  **Detailed View:** `/complaint/:id` page showing full details, timeline, and admin response area.
2.  **Upvote Logic:**
    -   Clicking upvote increments the counter in local state (updates mock data store).
    -   **Visuals:** Heart icon fills and pops.
3.  **Timeline Component:** Vertical steps showing `Submitted -> Verified -> Resolved`.
4.  **Mock Data Store:** Create a centralized `mockData.js` file with seed data for Users and Complaints to simulate distinct app states.

### Phase 5: Committee & Admin Dashboards (Hours 7-10)
**Goal:** Management interfaces for processing complaints.
1.  **Committee Dashboard:**
    -   **Inbox:** list of "Pending Verification" complaints.
    -   **Actions:** "Verify & Assign Urgency" modal, "Reject" button.
    -   **Urgency Logic:** Setting 'High' urgency triggers a visual alert (mock SMS notification toast).
2.  **Admin Dashboard:**
    -   **Analytics Summary:** Cards showing "Open", "Resolved", "Overdue".
    -   **Kanban/List View:** Complaints grouped by status.
    -   **Resolution Flow:** Form to add "Admin Response" and "Attach Proof" (mock link).
    -   **Extension Request:** Button to request deadline extension (updates state).

### Phase 6: Polish, Animations & PWA (Hours 10-12)
**Goal:** Finalize the user experience and responsiveness.
1.  **Animations:** Add `AnimatePresence` for smooth route transitions. Add layout animations for list reordering.
2.  **Responsive Check:** Ensure mobile view (bottom nav, touch targets) is flawless.
3.  **PWA Setup:** Add `manifest.json` and service worker registration (vite-pwa plugin) to make it installable.
4.  **Final Mock Data Polish:** Ensure the demo starts with a rich set of examples (some overdue, some high urgency, some resolved).

### Phase 7: Backend Integration (Firebase)
**Goal:** Migrate from mock data to a live Firebase backend (to be done after the initial 12-hour hackathon or as a bonus phase).
1.  **Firebase Setup:** Initialize Firebase in the project using the config from `project_overview.md`.
2.  **Auth Migration:** Replace `mockLogin` in `AuthContext` with `signInWithEmailAndPassword` (Firebase Auth).
3.  **Data Migration:**
    -   Create a script to seed Firestore with our `mockData`.
    -   Replace local state updates with `addDoc`, `updateDoc`, and `onSnapshot` listeners.
    -   Use the schema defined in `project_overview.md`.
4.  **Storage:** Implement actual image uploads using Firebase Storage instead of mock URLs.
