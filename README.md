# Aura — AI Resume Screening

Aura is an AI-powered resume screening tool that helps hiring teams evaluate candidates faster. Candidates upload their resume PDFs through a public careers page, and the system uses GPT-4o to score, rank, and provide detailed assessments. Admins manage job postings, review AI-generated screening results, and provide feedback on scoring accuracy.

> **Backend Repository:** [github.com/xxkhanxx77/aura-poc-llm](https://github.com/xxkhanxx77/aura-poc-llm)
> This frontend connects to the Aura backend API. Clone the backend repo first to run the full application.

## Screenshots

### Careers Page (Candidate View)

Candidates browse open positions, expand a job card, and submit their resume PDF. After submission they see a confirmation message — the detailed AI analysis is only visible to admins.

![Careers Page](./admin-page-ui-demo.png)

### Admin Dashboard

Admins create jobs, view all screening results with AI scores (0-100), strengths, weaknesses, and match badges. Includes search by name/date, sort controls, and a feedback system to rate AI assessments.

![Admin Dashboard](./career-page-ui-demo.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 7, Tailwind CSS 4, React Router 7 |
| Backend | FastAPI, Python 3.11, SQLAlchemy, Pydantic |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Vector DB | Qdrant (cosine similarity search) |
| AI | OpenAI GPT-4o (scoring), text-embedding-3-small (embeddings) |
| Infrastructure | Docker Compose (4 containers) |

## Prerequisites

- **Node.js** 18+ and npm
- **Docker** and **Docker Compose**
- **OpenAI API key** (for GPT-4o and embeddings)

## Quick Start

### 1. Start the Backend

The backend runs as 4 Docker containers: FastAPI app, PostgreSQL, Redis, and Qdrant. Clone the backend repo from [github.com/xxkhanxx77/aura-poc-llm](https://github.com/xxkhanxx77/aura-poc-llm) first.

```bash
# Clone the backend repository
git clone https://github.com/xxkhanxx77/aura-poc-llm.git

# Navigate to the infra directory
cd aura-poc-llm/infra

# Copy the environment template
cp .env.example .env

# Edit .env and add your OpenAI API key
# AURA_OPENAI_API_KEY=sk-proj-your-key-here

# Build and start all services
docker compose up --build -d

# Initialize the database tables
docker compose exec -T app python -m scripts.init_db

# Seed sample data (1 job + 3 sample resumes)
docker compose exec -T app python -m scripts.seed_data
```

Verify the backend is running:

```bash
curl http://localhost:8000/health
# {"status": "ok"}
```

Swagger API docs are available at [http://localhost:8000/docs](http://localhost:8000/docs).

### 2. Start the Frontend

```bash
# Navigate to the frontend directory
cd aura-frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000/api/v1 |
| Swagger Docs | http://localhost:8000/docs |
| Health Check | http://localhost:8000/health |

## How It Works

1. **Admin creates a job** on the `/admin` page with title, description, and requirements
2. **Candidate visits** the careers page at `/`, sees active jobs, and uploads a PDF resume
3. **Backend processes** the resume: extracts text, chunks it, embeds in Qdrant, and scores with GPT-4o
4. **Candidate sees** a confirmation message that their application was submitted
5. **Admin reviews** screening results: AI score (0-100), strengths, weaknesses, experience/skills match
6. **Admin provides feedback** (1-5 stars) on the AI assessment for continuous improvement

## Project Structure

```
src/
  main.jsx                # Entry point (BrowserRouter wraps App)
  App.jsx                 # Routes: "/" -> CareerPage, "/admin" -> AdminPage
  api.js                  # All backend API calls (fetch-based)
  index.css               # Tailwind imports + custom theme + animations
  pages/
    CareerPage.jsx        # Public job listings with skeleton loaders
    AdminPage.jsx         # Admin dashboard with stats, search, sort, feedback tracking
  components/
    Navbar.jsx            # Floating glassmorphism navigation bar
    JobCard.jsx           # Expandable job card with chevron animation
    ApplicationForm.jsx   # Resume upload form with drag-style file zone
    CreateJobForm.jsx     # Admin form to create new jobs
    ResultCard.jsx        # Screening result with score ring, strengths/weaknesses
    ScoreBar.jsx          # Animated SVG circular score ring (0-100)
    MatchBadge.jsx        # Experience/skills match badge with dot indicator
    FeedbackForm.jsx      # Star rating form with hover preview
```

## API Endpoints

All endpoints are prefixed with `/api/v1`. The frontend calls these via `src/api.js`.

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/jobs` | Create a new job posting |
| `GET` | `/jobs` | List all jobs |
| `GET` | `/jobs/{id}` | Get a single job |
| `POST` | `/resumes/upload-pdf` | Upload PDF resume + auto-screen (FormData) |
| `POST` | `/resumes` | Upload resume as plain text |
| `GET` | `/resumes` | List all resumes |
| `POST` | `/screen` | Screen all resumes for a job |
| `GET` | `/results/{job_id}` | Get screening results for a job |
| `POST` | `/results/{id}/feedback` | Submit feedback (1-5 rating) on a result |
| `GET` | `/health` | Health check |

## Features

- **Careers page** — Public job listings filtered to active-only, with skeleton loading states
- **PDF resume upload** — Drag-style upload zone, PDF-only validation
- **Instant AI screening** — GPT-4o scores resumes 0-100 with detailed reasoning
- **Score visualization** — Animated SVG circular score rings (green/yellow/red)
- **Strengths & weaknesses** — Itemized with evidence from the resume
- **Match badges** — Experience and skills match level (strong/partial/none)
- **Admin dashboard** — Stats cards, job management, screening controls
- **Search & sort** — Filter candidates by name or date, sort by score/name/time
- **Feedback system** — Star rating on AI assessments, reviewed candidates sort to bottom
- **Timestamps** — Created dates on jobs and screening results
- **Responsive design** — Works on mobile, tablet, and desktop

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `AURA_OPENAI_API_KEY` | Yes | OpenAI API key for GPT-4o and embeddings |
| `AURA_DATABASE_URL` | No | PostgreSQL connection string (set by Docker) |
| `AURA_REDIS_URL` | No | Redis connection string (set by Docker) |
| `AURA_QDRANT_URL` | No | Qdrant connection string (set by Docker) |
| `AURA_JWT_SECRET` | No | JWT signing secret (optional for demo mode) |

## Scripts

```bash
npm run dev       # Start development server (port 5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## License

This project is for educational and personal use.
