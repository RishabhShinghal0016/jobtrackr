# JobTrackr

A full-stack MERN application to track your job applications through their pipeline — Applied, Interview, Offer, Rejected — with AI tools built in: ATS resume scoring, job-description match scoring, and tailored cover letter generation, powered by OpenAI.

## Tech stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT auth, bcrypt, OpenAI API
- **Frontend:** React 18, Vite, React Router, Tailwind CSS, Axios

## Features

- Register / login with JWT auth (passwords hashed with bcrypt)
- Add, edit, delete job applications, each with its own job description
- Filter by status, search by company/role
- Dashboard with live stats and a pipeline breakdown chart
- **AI resume analyzer** — pastes into an ATS score (0-100), strengths, weaknesses, suggestions
- **AI job-match scoring** — compares your resume against a specific job description, returns a fit score plus matched/missing skills
- **AI cover letter generator** — writes a tailored, non-generic cover letter per application using your resume + the job description
- Fully responsive UI

## Project structure

```
jobtrackr/
├── backend/
│   ├── config/db.js
│   ├── config/openai.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── applicationController.js
│   │   └── aiController.js
│   ├── middleware/auth.js
│   ├── models/
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── aiRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   │   └── AIToolsPanel.jsx
    │   ├── pages/
    │   │   └── Resume.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Setup

### 1. Prerequisites
- Node.js 18+
- MongoDB running locally, or a free MongoDB Atlas cluster
- An OpenAI API key (platform.openai.com) for the AI features

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI, JWT_SECRET, and OPENAI_API_KEY
npm run dev
```

Backend runs on `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`.

### 4. Use it
Open `http://localhost:5173`, register an account, paste your resume text on the **Resume** page, then add applications with job descriptions to unlock match scoring and cover letter generation.

## API reference

| Method | Route | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Create account | No |
| POST | /api/auth/login | Login | No |
| GET | /api/auth/me | Current user | Yes |
| GET | /api/auth/resume | Get saved resume text | Yes |
| PUT | /api/auth/resume | Save resume text | Yes |
| GET | /api/applications | List (supports `?status=&search=`) | Yes |
| GET | /api/applications/stats | Status counts | Yes |
| POST | /api/applications | Create | Yes |
| PUT | /api/applications/:id | Update | Yes |
| DELETE | /api/applications/:id | Delete | Yes |
| POST | /api/ai/resume-analysis | ATS score + strengths/weaknesses/suggestions | Yes |
| POST | /api/ai/match-score | JD-resume fit score for one application | Yes |
| POST | /api/ai/cover-letter | Tailored cover letter for one application | Yes |

## Notes on the AI features

- All AI calls happen server-side — the OpenAI key never reaches the browser.
- Default model is `gpt-4o-mini` (cheap, fast); override with `OPENAI_MODEL` in `.env`.
- If `OPENAI_API_KEY` is missing, AI endpoints return a clear 500 error instead of crashing the server.
- Match score and cover letter are cached on the `Application` document (`matchScore`, `matchedSkills`, `missingSkills`, `coverLetter`) so you don't need to regenerate on every page load.

## Notes for deployment

- Backend: deploy to Render/Railway, set env vars from `.env.example` (including `OPENAI_API_KEY`)
- Frontend: deploy to Vercel/Netlify, set `VITE_API_URL` to your deployed backend URL
- MongoDB: use MongoDB Atlas for a free hosted cluster

## Possible extensions

- Kanban drag-and-drop board for statuses
- Email reminders for stale applications
- Resume file upload (PDF) with text extraction instead of paste
- Interview round sub-tracking
- Streaming AI responses instead of blocking requests

