# Nexora

**An AI-powered CRM platform designed to help teams manage leads, track sales activities, organize customer relationships, and make smarter decisions with AI.**

Nexora brings essential CRM workflows into one workspace — from managing leads and contacts to tracking sales pipelines, organizing follow-ups, monitoring analytics, and generating AI-powered sales insights.

- **Live Demo:** https://nexora.amarbholwankar19.workers.dev/
- **Repository:** https://github.com/amar123s/Nexora

---

## Table of Contents

- [Features](#features)
- [How It Works](#how-it-works)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Engineering Decisions](#engineering-decisions)
- [Project Structure](#project-structure)
- [API Overview](#api-overview)
- [Run Locally](#run-locally)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Limitations](#limitations)
- [Roadmap](#roadmap)

---

## Features

- **Authentication and Authorization.** Register and log in securely using JWT authentication and bcrypt password hashing, with protected routes and persistent login sessions.
- **Lead Management.** Create, update, delete, search, filter, sort, and export leads. Switch between table and card views to manage your sales pipeline.
- **Lead Detail Drawer.** Access lead information through a quick-view panel with inline actions and editing capabilities.
- **Sales Pipeline.** Manage deals using a Kanban board with stages: New → Qualified → Proposal → Won → Lost. Drag and drop deals between stages while keeping pipeline values visible.
- **Contact Management.** Organize customer relationships through a searchable contact grid with tags, favorites, detail views, and CRUD operations.
- **Notes Management.** Create notes linked to leads, pin important information, and search note content.
- **Follow-up Tasks.** Track tasks with due dates, priorities, completion status, and overdue/today indicators.
- **Dashboard Analytics.** Monitor CRM performance through KPI cards, pipeline engagement, revenue trends, lead sources, top deals, and recent activity.
- **AI Lead Summary.** Generate structured lead summaries, risk scores, suggested priorities, and recommended next actions using Google Gemini.
- **AI Email Generator.** Draft professional emails for leads based on a selected purpose and tone.
- **AI Sales Insights.** Analyze pipeline data and generate a health score, observations, and prioritized recommendations.
- **Multi-Tenant Ready.** Records are scoped to their respective owners to keep user data isolated.

## How It Works

1. Users register or log in to access their CRM workspace.
2. Leads and contacts are created and organized in the CRM.
3. Deals move through the sales pipeline as opportunities progress.
4. Tasks and notes help users manage follow-ups and customer interactions.
5. Dashboard analytics provide an overview of sales activity and performance.
6. AI features analyze lead and pipeline data to generate summaries, emails, and actionable insights.

## Architecture

```mermaid
flowchart LR
    UI[React Frontend] --> API[Express API]
    API --> AUTH[Authentication Middleware]
    AUTH --> ROUTES[API Routes]
    ROUTES --> CTRL[Controllers]
    CTRL --> SERVICES[Services]
    SERVICES --> MODELS[Mongoose Models]
    MODELS --> DB[(MongoDB)]
    SERVICES --> AI[Google Gemini API]
```

The application follows a modular backend architecture, separating routing, request handling, business logic, and database operations. AI functionality is integrated through dedicated backend endpoints.

## Tech Stack

| Area | Technologies |
|---|---|
| **Frontend** | React 19, JavaScript |
| **Styling** | Tailwind CSS v4 |
| **Build Tool** | Vite |
| **Backend** | Node.js, Express 5, ES Modules |
| **Database** | MongoDB, Mongoose |
| **AI Integration** | Google Gemini API, `@google/genai` |
| **Authentication** | JWT, bcrypt |
| **API** | REST APIs |
| **Development Tools** | Git, GitHub, Postman |
| **Deployment** | Render, Cloudflare |

## Engineering Decisions

- **Modular backend architecture.** Routes, controllers, middleware, models, and services are separated to keep responsibilities clear and maintainable.
- **Protected API endpoints.** JWT authentication is used to protect user-specific CRM operations.
- **Password security.** Passwords are hashed using bcrypt instead of storing plain-text credentials.
- **Owner-scoped data.** Database queries are designed to restrict records to their respective authenticated users.
- **Centralized error handling.** Custom error middleware provides a consistent approach to handling API errors.
- **AI-assisted workflows.** Gemini integration supports structured lead summaries, email generation, and sales insights.
- **Environment-based configuration.** Sensitive configuration is managed through environment variables rather than hardcoded credentials.

## Project Structure

```text
Nexora/
├── Backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── util/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ai/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── leads/
│   │   │   └── ui/
│   │   ├── context/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| `/api/auth` | Authentication routes | Registration and login |
| `/api/leads` | Lead routes | Lead management |
| `/api/contacts` | Contact routes | Contact management |
| `/api/notes` | Notes routes | Notes management |
| `/api/tasks` | Task routes | Follow-up task management |
| `/api/ai` | AI routes | AI-powered CRM features |
| `/api/analytics` | Analytics routes | Dashboard analytics |

The API is organized into dedicated route modules for each CRM domain.

## Run Locally

**Prerequisites:** Node.js, MongoDB, and a Google Gemini API key.

### 1. Clone the repository

```bash
git clone https://github.com/amar123s/Nexora.git
cd Nexora
```

### 2. Install backend dependencies

```bash
cd Backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../Frontend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the Backend directory and configure the required values.

Create the frontend environment file if required by the API configuration.

### 5. Start the backend

```bash
cd Backend
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd Frontend
npm run dev
```

Open the local Vite URL shown in your terminal.

## Environment Variables

Configure the following values according to the variable names used in your application.

**Backend**

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `NODE_ENV` | Application environment (`development` or `production`) |
| `CLIENT_URL` | Allowed frontend origin |
| `MONGO_URI` | MongoDB connection string |
| `JWT` | Secret used for JWT authentication |
| `JWT_EXPIRES_IN` | JWT token expiration duration |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_MODEL` | Google Gemini model name |

**Frontend**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL used by the frontend |

Never commit `.env` files or expose API keys and authentication secrets.

## Deployment

The intended deployment architecture is:

| Component | Platform |
|---|---|
| Frontend | Cloudflare Pages |
| Backend | Render |
| Database | MongoDB |

Set the frontend's API URL to the deployed backend and configure the backend's `CLIENT_URL` to match the deployed frontend origin.

## Limitations

- AI-generated content should be reviewed before being used in customer communication.
- The application requires valid MongoDB and Gemini API configuration.
- Deployment availability and response times depend on the hosting provider and service plan.

## Roadmap

- Containerize the application with Docker.
- Add Docker Compose for local development.
- Set up GitHub Actions for CI/CD.
- Improve automated testing and deployment checks.
- Expand AI-assisted CRM workflows.
- Improve production monitoring and error observability.

---

## Author

**Amar Bholwankar**

- GitHub: https://github.com/amar123s
- LinkedIn: https://linkedin.com/in/amar-bholwankar

Built as a full-stack project exploring CRM workflows, scalable backend architecture, and practical AI integration.
