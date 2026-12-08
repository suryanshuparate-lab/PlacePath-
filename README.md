#Link/render--https://placepath.onrender.com/
# PlacePath – Smart Placement Preparation Tracker

PlacePath is a modern, responsive placement preparation management application for students. It centralizes interview planning, study sessions, quizzes, resume preparation, practice tracking, collaborative cohorts, notifications, and analytics.

## Problem statement

Students manage scattered notes, deadlines, and study plans across many apps. This makes interview dates, pending work, and preparation progress difficult to monitor.

## Problem identification

- Preparation activities lack a centralized schedule.
- Weekly targets and actual study time are not linked.
- Interview and quiz deadlines are easy to miss.
- Resume and practice progress is difficult to measure.
- Collaborative preparation is not organized.

## Proposed solution

PlacePath provides one SaaS-style dashboard with local CRUD workflows, visual progress, reminders, countdowns, charts, and a printable resume. Demo data makes the complete system usable immediately.

## Key features

- Interview tracker with status, countdowns, sorting, and CRUD
- Weekly study planner with target, duration, completion, and progress
- Quiz tracker with scores and performance history
- Resume checklist, details editor, preview, and print/PDF support
- Practice tracker across eight preparation categories
- Local-storage practice cohorts with shared goals and sessions
- Date-based notification center
- Analytics for study, quiz, practice, resume, and interview progress
- Editable student profile and resettable demo data
- Responsive desktop, tablet, and mobile interface

## Technology stack

- React.js and React Router
- Recharts and Lucide icons
- HTML5 and CSS3
- Node.js and Express.js REST API
- Browser LocalStorage

No database or external authentication is used.

## System architecture

```text
React Frontend
  -> React components/pages/hooks
  -> LocalStorage persistent state
  -> Optional Express REST API for calculations and validation

Express Backend
  -> REST routes
  -> Input validation middleware
  -> Date and weekly progress utilities
  -> In-memory API examples (no database)
```

## Folder structure

```text
placement-tracker/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── services/
│       ├── utils/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── utils/
│   └── server.js
├── README.md
└── .gitignore
```

## Installation

Requirements: Node.js 18+

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually http://localhost:5173).

In a second terminal:

```bash
cd backend
npm install
npm start
```

The API runs at http://localhost:5000.

## API endpoints

- `GET /api/health`
- `POST /api/calculate/weekly-progress`
- `POST /api/calculate/days`
- `POST /api/calculate/quiz-average`
- CRUD routes for `/api/interviews`, `/api/sessions`, `/api/quizzes`, `/api/practices`, and `/api/cohorts`

## Data assumptions and limitations

- All application records persist only in browser LocalStorage.
- Cohort data is device-local and not synchronized between students.
- The Express API is stateless and does not replace LocalStorage as the primary frontend persistence layer.
- API collections are in-memory examples and reset when the backend restarts.
- Browser print functionality is used to save the resume as PDF.

## Future enhancements

- PWA offline installation
- Optional cloud synchronization
- Real shared cohort accounts
- Calendar export and push notifications
- AI-based interview question recommendations
- Resume PDF templates and ATS analysis

## Render deployment

PlacePath includes a root `package.json` and `render.yaml`, so Render can build and start the complete application from the repository root.

When creating the service manually:

1. Connect the GitHub repository.
2. Select **Web Service**.
3. Set **Root Directory** to `.` (repository root).
4. Set **Build Command** to `npm install && npm run build`.
5. Set **Start Command** to `npm start`.
6. Deploy.

The build creates `frontend/dist`, and `backend/server.js` serves the React application together with the `/api` routes. Alternatively, create the service through the Blueprint using `render.yaml`.
