# CampusWatch Project Overview

## 1. Overview
CampusWatch is a transparent, community-verified campus grievance platform designed to bridge the accountability gap between students and administration. By making complaints publicly visible, time-bound, and subject to independent student verification, CampusWatch ensures that every campus issue is addressed transparently.

The platform is designed as a **Progressive Web App (PWA)** to ensure accessibility across devices.

## 2. Platform Architecture
The application features a single landing page with three distinct login options:
1.  **Student Login**
2.  **Student Committee Login**
3.  **Admin Login**

---

## 3. User Roles & Functionalities

### 3.1 Student Login
**Authentication:**
-   **Username:** College Email ID.
-   **Password:** Self-created.
-   **Registration:** Students can create an account if one doesn't exist.
-   **Security:** Credentials are verified, and specific error handling is in place. Accounts are hidden from Committee and Admin.

**Dashboard:**
Upon login, students access a dashboard with two primary complaint categories:

1.  **Department Wise:**
    -   Select specific department from a list.
    -   Raise complaints specific to that department.
    -   Option for **Private Complaints** (visible only to Student Committee).

2.  **General:**
    -   For common campus issues (Mess, Infrastructure, Safety, Transport, Wi-Fi).
    -   Option for **Private Complaints** (visible only to Student Committee).

**Complaint Submission Page:**
-   **Description Box:** Full details of the issue.
-   **Photo Upload:** Evidence or context.
-   **Location Tag:** Exact location of the issue.
-   **Visibility Toggle:** Public or Private.
-   **Status Badge:** Current status and timeline.
-   **Admin Response:** Visible after admin replies.
-   **Committee Verification Status:** Indicates if the complaint has been verified.
-   **Flag Button:** Allows students to flag a "Resolved" complaint if the issue persists. Moves to Committee for review -> Reopens if valid.

**Upvote System:**
-   Students can upvote public complaints.
-   **Threshold:** > 30 upvotes.
    -   **Action:**
        -   Start timestamp recorded.
        -   Complaint pushed to Committee and Admin dashboards.
        -   **7-Day Countdown** begins.
        -   **Overdue:** If not resolved in 7 days -> Auto-highlighted red -> Committee notified to question Admin.

**Solved Complaints Section:**
-   List of complaints marked "Resolved" by Admin.
-   **Verification:** Students click "Confirm Resolved".
-   **Closure:** Requires 30 student confirmations to be officially closed.
-   **Data Retention:** Resolved complaints and their data are stored for 10 days after resolution.
-   **Flagging:** Any student can flag a resolved complaint if the issue recurs.

### 3.2 Student Committee Login
**Authentication:**
-   **Credentials:** Pre-created by Admin (Username & Password).
-   **Handover:** Accounts are permanent roles; credentials are passed to new committee members upon graduation or term end.
-   **Registration:** No open registration to prevent abuse.

**Responsibilities:**
1.  **Complaint Screening:** Review every complaint before it goes public. Reject spam/duplicates with reasons.
2.  **Urgency Assignment:** Assign Low/Medium/High urgency to genuine complaints.
    -   **High Urgency:** Triggers an automatic SMS notification to the Admin.
3.  **Private Complaint Handling:** Review private complaints and forward genuine ones to Admin (anonymized).
4.  **Resolution Verification:** Review Admin's proof of resolution. Approve or Reject (sends back to "In Progress").
5.  **Flag Review:** Investigate student flags on resolved complaints. Decide to reopen if valid.
6.  **Deadline Enforcement:** Notifications for complaints crossing the 7-day deadline. Empowered to question the department.

### 3.3 Admin Login
**Authentication:**
-   **Credentials:** Single fixed Admin account (Username & Password).
-   **Contact Info:** Mobile number collected upon account creation (for urgent SMS alerts).

**Dashboard:**
-   Organized by category tabs: Mess, Infrastructure, Hostel, Safety, Department Wise.

**Responsibilities:**
1.  **View Complaints:** See all forwarded complaints (including private ones, anonymized).
2.  **Respond:** Post official responses visible to everyone.
3.  **Update Status:** Move complaints: Open -> In Progress -> Resolved. Use of "Resolved" requires proof upload.
4.  **Upload Proof:** Photo, document, or written explanation required for resolution.
    -   **Format:** JPG/PNG only.
5.  **Request Extension:** Formally request deadline extension with reason (Committee reviews).
    -   **Limit:** Maximum 2 extensions per complaint (7 days each).
6.  **Deadline Management:** 7-day resolution mandate for >30 upvote complaints. Overdue items highlighted red.

**Restrictions:**
-   Cannot self-declare resolution without proof.
-   Cannot see student identity.
-   Cannot close complaints without 30 student confirmations.
-   Cannot modify or delete complaints.
-   Cannot override Committee rejection.

---

## 4. Workflow Summary
1.  **Submission:** Student submits complaint -> Committee Screen.
2.  **Screening:** Committee accepts/rejects + assigns urgency.
3.  **Public/Admin View:** Accepted complaints appear on feeds.
4.  **Upvoting:** If upvotes > 30 -> 7-day timer starts.
5.  **Resolution:** Admin posts proof -> Marks Resolved -> Committee verifies proof.
6.  **Confirmation:** Students confirm resolution -> 30 confirmations -> Closed.
7.  **Escalation:** If deadline missed -> Committee notified -> Formal questioning.

---

## 5. Technical Implementation Details
1.  **Data Privacy:** The database stores the Student ID linked to each complaint for audit purposes, but it must be masked in all API responses to ensure anonymity in the frontend.
2.  **Concurrency:** Simultaneous upvotes/confirmations handling is not required for the initial phase.
3.  **Doubts:** None at this stage.

## 6. Future Plans
1.  **Mobile Application:** Develop native iOS and Android wrappers for the PWA using React Native or Flutter for better push notifications and offline access.
2.  **AI-Powered Categorization:** Implement NLP to automatically suggest the correct department/category for a complaint to reduce Committee workload.
3.  **Sentiment Analysis:** Analyze complaint descriptions to gauge overall campus sentiment and identify "hotspots" of dissatisfaction.
4.  **Integration with College ID:** direct integration with the college's existing LDAP/SSO system for seamless student login.
5.  **Multi-Language Support:** Allow complaints to be registered in local languages with auto-translation features for administration.
6.  **Graphical Analytics Dashboard:** Advanced visualization for Admins to view trends over time (e.g., "Mess complaints peaked in November").

---

## 7. Backend & Data Schema (Firebase)

### 7.1 Firebase Configuration
(Mock data will be used initially; this config is for future migration)

```javascript
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrWcRacL_OTBIg6CeuYTxDR19qfGc4Qos",
  authDomain: "campuswatch-7f272.firebaseapp.com",
  projectId: "campuswatch-7f272",
  storageBucket: "campuswatch-7f272.firebasestorage.app",
  messagingSenderId: "469191986590",
  appId: "1:469191986590:web:6339c732b5f9b728635a8f",
  measurementId: "G-WRZ16M1WCK"
};
```

### 7.2 Firestore Schema Design

#### Collection: `users`
-   `uid` (String, PK): Firebase Auth ID.
-   `email` (String): College email.
-   `role` (String): "student", "committee", "admin".
-   `name` (String, Optional): Student name (hidden from committee/admin).
-   `department` (String, Optional): Committee member's department.
-   `phone` (String, Optional): Admin's mobile for SMS.
-   `createdAt` (Timestamp).

#### Collection: `complaints`
-   `id` (String, PK): Auto-generated.
-   `title` (String): Short summary.
-   `description` (String): Full details.
-   `category` (String): "Department", "Gen-Mess", "Gen-Infra", "Gen-Safety", "Gen-Transport", "Gen-WiFi".
-   `department` (String, Optional): If category is Department-wise.
-   `images` (Array of Strings): URLs.
-   `location` (String).
-   `isPrivate` (Boolean).
-   `status` (String): "PendingVerification", "Open", "InProgress", "Resolved", "Closed", "Rejected".
-   `urgency` (String): "Low", "Medium", "High".
-   `createdBy` (String, Ref): `users.uid` (Masked).
-   `createdAt` (Timestamp).
-   `upvotes` (Array of Strings): User UIDs.
-   `upvoteCount` (Number).
-   `adminResponse` (String).
-   `resolutionProof` (String): URL (JPG/PNG).
-   `resolvedAt` (Timestamp).
-   `confirmations` (Array of Strings): User UIDs.
-   `confirmationCount` (Number): 30 required for closure.
-   `extensionCount` (Number): Max 2.
-   `deadline` (Timestamp).
-   `flaggedBy` (Array of Strings): User UIDs.
-   `history` (Array of Objects): Audit log of status changes.

#### Collection: `extensions`
-   `id` (String, PK).
-   `complaintId` (String, Ref).
-   `requestedAt` (Timestamp).
-   `reason` (String).
-   `status` (String): "Pending", "Approved", "Rejected".

