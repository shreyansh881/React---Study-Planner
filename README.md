# 📚 StudyTracker

A modern, full-featured study session tracking application built with React and Firebase. Track your study habits, set goals, visualize progress with interactive charts, and stay consistent with daily reminders.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-12.12-FFCA28?logo=firebase&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.2-06B6D4?logo=tailwindcss&logoColor=white)

---

## ✨ Features

### 🔐 Authentication
- **Email/Password Login** — Secure sign-in with Firebase Authentication
- **Account Creation** — One-click signup with automatic profile setup
- **Protected Routes** — All app pages require authentication
- **Password Change** — Update your password from the Settings page with re-authentication

### 📊 Dashboard
- **Today's Progress** — Visual progress bar tracking daily study minutes against your custom goal
- **Stats Cards** — At-a-glance metrics: total minutes, today's goal progress, and session count
- **Session Management** — View, search, and delete study sessions
- **Personalized Greeting** — Displays your name from profile settings
- **Subject Search** — Filter sessions by subject name in real-time

### ➕ Add Session
- **Quick Subject Select** — Saved subjects appear as clickable chips for one-tap selection
- **Duration Quick-Picks** — Preset buttons (15m, 30m, 45m, 60m, 90m) with your preferred session length highlighted
- **Custom Duration** — Enter any duration from 1 to 1440 minutes
- **Input Validation** — Prevents empty fields, negative values, and durations exceeding 24 hours
- **Keyboard Support** — Press Enter to submit from any field

### 📈 Analytics
- **Interactive Charts** — Switch between Line, Bar, and Pie chart views powered by Recharts
  - **Line Chart** — Study minutes over time (by date)
  - **Bar Chart** — Total minutes per subject
  - **Pie Chart** — Subject distribution breakdown
- **Daily & Weekly Goal Progress** — Visual progress bars with percentage tracking
- **Subject Breakdown** — Sorted list with per-subject progress bars showing time distribution
- **Top Subject** — Highlights your most-studied subject with percentage of total
- **Smart Insights** — AI-like recommendations (e.g., "Focus on balance" when one subject dominates)
- **Summary Stats** — Total sessions, subjects tracked, average daily minutes, total hours

### ⚙️ Settings
- **Profile Management** — Edit display name (synced to Firebase Auth + Firestore)
- **Study Goals** — Customize daily goal (quick-select: 60/90/120/150/180 min) and weekly goal
- **Preferred Session Length** — Set your ideal study block (25m Pomodoro, 30m, 45m, 60m)
- **Saved Subjects** — Add/remove subjects as tags for quick selection when logging sessions
- **Study Reminder** — Toggle daily browser notifications at a custom time
- **Change Password** — Secure password update with current password verification
- **Account Info** — View User ID, email, and account creation date

### 🔔 Study Reminders
- **Browser Notifications** — Get reminded to study at your chosen time every day
- **Permission Handling** — Automatically requests notification permission when enabled
- **Once-Per-Day** — Smart deduplication prevents repeated notifications

### 🎨 Theming
- **5 Color Themes** — Purple, Blue, Green, Pink, Orange
- **Dark Mode Support** — Respects system preference via `prefers-color-scheme`
- **Persistent Theme** — Saved to localStorage, persists across sessions
- **CSS Custom Properties** — Dynamic theme colors applied via CSS variables

### 📱 Responsive Design
- **Desktop** — Persistent sidebar with full navigation
- **Mobile** — Collapsible sidebar with hamburger menu and overlay
- **Adaptive Layouts** — Grid layouts adjust from 1 to 4 columns based on screen size

---

## 🏗️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework with hooks and functional components |
| **Vite 8** | Build tool and dev server |
| **Firebase Auth** | User authentication (email/password) |
| **Cloud Firestore** | NoSQL database for sessions and user settings |
| **Tailwind CSS 4** | Utility-first styling |
| **Recharts** | Interactive chart library (Line, Bar, Pie) |
| **React Router 7** | Client-side routing with protected routes |
| **React Toastify** | Toast notifications for user feedback |
| **React Icons** | Icon library (Feather Icons + Material Design) |

---

## 📁 Project Structure

```
study-tracker/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── EmptyState.jsx       # Empty state placeholder
│   │   ├── EnhancedChart.jsx    # Line/Bar/Pie chart switcher
│   │   ├── Layout.jsx           # App shell (sidebar + main content)
│   │   ├── ProtectedRoute.jsx   # Auth guard for routes
│   │   ├── SkeletonLoader.jsx   # Loading skeleton animations
│   │   ├── StatsCard.jsx        # Gradient stats card
│   │   ├── StatsChart.jsx       # Basic chart component
│   │   ├── StudyReminder.jsx    # Browser notification scheduler
│   │   └── Toast.jsx            # Toast notification helpers
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx          # Firebase auth state
│   │   ├── ThemeContext.jsx         # Color theme management
│   │   └── UserSettingsContext.jsx  # User preferences (goals, subjects, etc.)
│   ├── pages/               # Route-level page components
│   │   ├── AddSession.jsx       # Log a new study session
│   │   ├── Analytics.jsx        # Charts, insights, and goal tracking
│   │   ├── Dashboard.jsx        # Main dashboard with sessions list
│   │   ├── Login.jsx            # Login/signup page
│   │   └── Settings.jsx         # User profile and preferences
│   ├── services/            # External service configurations
│   │   └── firebase.js          # Firebase app initialization
│   ├── App.jsx              # Router configuration
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global design system (CSS custom properties)
│   └── main.jsx             # App entry point with providers
├── .env                     # Environment variables (not committed)
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- A **Firebase project** with Authentication and Firestore enabled

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/study-tracker.git
cd study-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 4. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use an existing one)
3. Enable **Authentication** → Email/Password sign-in method
4. Enable **Cloud Firestore** in production or test mode
5. Copy your Firebase config values to the `.env` file

### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 6. Build for Production

```bash
npm run build
```

The output will be in the `dist/` directory.

---

## 🗄️ Firestore Data Model

### `sessions` Collection
Each document represents one study session:

```json
{
  "userId": "firebase_auth_uid",
  "subject": "Mathematics",
  "duration": 45,
  "createdAt": "Timestamp"
}
```

### `userSettings` Collection
One document per user (document ID = user UID):

```json
{
  "displayName": "Shrey",
  "dailyGoal": 120,
  "weeklyGoal": 600,
  "preferredSessionLength": 45,
  "reminderEnabled": true,
  "reminderTime": "09:00",
  "subjects": ["Mathematics", "Physics", "Programming"]
}
```

### Recommended Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Sessions: users can only read/write their own
    match /sessions/{sessionId} {
      allow read, write: if request.auth != null
                         && resource == null
                         || resource.data.userId == request.auth.uid;
      allow create: if request.auth != null
                    && request.resource.data.userId == request.auth.uid;
    }

    // User Settings: users can only access their own document
    match /userSettings/{userId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

---

## 🧩 Component Architecture

```
main.jsx
├── ThemeProvider          ← Color theme context
│   └── AuthProvider      ← Firebase auth state
│       └── UserSettingsProvider  ← Goals, subjects, preferences
│           ├── StudyReminder     ← Browser notification scheduler
│           ├── ToastContainer    ← Toast notifications
│           └── App.jsx           ← Router
│               ├── Login ("/")
│               ├── Dashboard ("/dashboard")      ← ProtectedRoute
│               │   ├── StatsCard × 3
│               │   ├── Progress Bar
│               │   └── Session List (search + delete)
│               ├── AddSession ("/add")            ← ProtectedRoute
│               │   ├── Saved Subject Chips
│               │   └── Duration Quick-Picks
│               ├── Analytics ("/analytics")       ← ProtectedRoute
│               │   ├── StatsCard × 4
│               │   ├── EnhancedChart (Line/Bar/Pie)
│               │   ├── Daily & Weekly Goal Progress
│               │   ├── Subject Breakdown
│               │   └── Top Subject + Summary
│               └── Settings ("/settings")         ← ProtectedRoute
│                   ├── Profile
│                   ├── Study Goals
│                   ├── Saved Subjects
│                   ├── Study Reminder
│                   ├── Change Password
│                   └── Account Info
```

---

## 🎨 Design System

The app uses a comprehensive design system defined in `index.css` with CSS custom properties:

- **Colors** — Primary (purple), Secondary (cyan), Success, Warning, Danger with light/dark variants
- **Shadows** — 5 elevation levels (xs → xl) with dark mode adjustments
- **Typography** — System font stack with optimized rendering
- **Animations** — fadeIn, slideInUp/Down/Left/Right, pulse, bounce, shimmer
- **Components** — Cards, stat cards, progress bars, alerts, list items, buttons (primary/secondary/success/danger)
- **Responsive** — Mobile-first with breakpoint adjustments at 768px
- **Scrollbar** — Custom styled scrollbar for WebKit browsers

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 5173 |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- [React](https://react.dev/) — UI library
- [Firebase](https://firebase.google.com/) — Backend services
- [Recharts](https://recharts.org/) — Charting library
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [React Icons](https://react-icons.github.io/react-icons/) — Icon library
- [React Toastify](https://fkhadra.github.io/react-toastify/) — Toast notifications
