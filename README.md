# Aura Frontend -- AI Resume Screening UI

React frontend for the [Aura AI Resume Screening Tool](https://github.com/xxkhanxx77/aura-poc-llm).

## Screenshots

### Admin Dashboard (`/admin`)

View all jobs, AI screening results with scores, strengths, weaknesses, and submit feedback.

![Admin Dashboard](docs/images/admin-dashboard.png)

### Career Page (`/`)

Candidates browse open positions and apply by uploading a PDF resume. The AI screens instantly.

![Career Page](docs/images/career-page.png)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite | Fast dev server and build tool |
| Tailwind CSS | Styling |
| React Router | Client-side routing (2 pages) |

## Quick Start

### Prerequisites

- Node.js 18+
- Backend API running at `http://localhost:8000` ([setup instructions](https://github.com/xxkhanxx77/aura-poc-llm))

### Install and Run

```bash
git clone https://github.com/xxkhanxx77/aura-poc-frontend.git
cd aura-poc-frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

## Pages

### Career Page (`/`)

- Shows all open job positions as cards
- Click a job to expand the application form
- Upload a PDF resume, enter your name and email
- Submit to get an instant AI screening result (score, strengths, weaknesses)

### Admin Dashboard (`/admin`)

- Create new jobs with title, description, and requirements
- View all jobs and click to see screening results
- Results are ranked by score (highest first)
- Each result shows: score bar, experience/skills match, strengths, weaknesses, reasoning
- Submit feedback (1-5 rating) on any AI score

## API Endpoints Used

| Method | Endpoint | Used By |
|--------|----------|---------|
| GET | `/api/v1/jobs` | Both pages -- load job listings |
| POST | `/api/v1/jobs` | Admin -- create new job |
| POST | `/api/v1/resumes/upload-pdf` | Career -- upload PDF + screen |
| POST | `/api/v1/screen` | Admin -- screen all resumes |
| GET | `/api/v1/results/{job_id}` | Admin -- view screening results |
| POST | `/api/v1/results/{id}/feedback` | Admin -- rate AI scores |

## Backend

This frontend requires the Aura backend API running at `http://localhost:8000`.

See: **https://github.com/xxkhanxx77/aura-poc-llm**
