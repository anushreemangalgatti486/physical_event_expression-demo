# Smart Event Experience Management Website

A full-stack stadium operations platform designed to improve the physical event experience for attendees at large-scale sporting venues. The system combines smart crowd navigation, queue intelligence, parking guidance, admin coordination, attendee alerts, and feedback analytics in one connected experience.

## Objective

This project helps stadium operators and attendees reduce friction during live events by:

- optimizing crowd flow across gates and concourses
- reducing waiting times for services
- enabling real-time coordination for event staff
- improving entry, parking, and emergency readiness
- capturing feedback and operational insights

## Tech Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript (ES Modules)

### Backend
- Node.js
- Express.js
- WebSocket server using `ws`
- JWT authentication

### Database
- MySQL
- SQL schema and seed files included

## Implemented Core Features

### 1. Smart Crowd Navigation
- Live crowd density feed by venue zone
- AI-style route recommendations for fastest paths
- Heatmap-style venue map with congestion states
- Emergency evacuation guidance panel

### 2. Real-Time Queue Management
- Wait times for entry gates, food stalls, restrooms, and merch stores
- QR-based fast-entry lane support
- Pre-book service options to avoid lines

### 3. Live Event Coordination Dashboard
- Admin command center with role-based access
- Incident monitoring
- Alert publishing and attendee notification feed
- Congestion analytics and queue threshold tracking

### 4. Attendee Mobile-Friendly Interface
- Personalized attendee dashboard
- Ticket, gate, parking, and seat visibility
- Event schedule and live notifications
- Assistant quick prompts

### 5. Smart Parking & Entry System
- Live parking slot availability
- Gate recommendation based on venue conditions
- Guidance messages for the best arrival route

### 6. Feedback & Analytics
- Attendee feedback submission form
- Feedback stream in admin panel
- Average wait time, congestion peaks, satisfaction score, and AI prediction summary

## Advanced Features Included

- WebSocket live updates for crowd, queue, and parking refresh
- AI-style congestion prediction summary
- Attendee assistant prompts
- Wearable tracking pilot indicator in admin dashboard
- QR smart-entry concept integrated into the attendee flow

## Folder Structure

```text
physical_event_expression-demo/
|-- backend/
|   |-- database/
|   |   |-- schema.sql
|   |   `-- seed.sql
|   |-- src/
|   |   |-- config/
|   |   |   `-- database.js
|   |   |-- middleware/
|   |   |   `-- auth.js
|   |   |-- routes/
|   |   |   |-- adminRoutes.js
|   |   |   |-- authRoutes.js
|   |   |   `-- publicRoutes.js
|   |   |-- services/
|   |   |   |-- liveDataService.js
|   |   |   `-- mockData.js
|   |   `-- server.js
|   |-- .env.example
|   |-- package.json
|   `-- package-lock.json
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   |-- MetricCard.jsx
|   |   |   |-- ProtectedRoute.jsx
|   |   |   `-- ShellLayout.jsx
|   |   |-- context/
|   |   |   |-- AuthContext.jsx
|   |   |   `-- EventContext.jsx
|   |   |-- pages/
|   |   |   |-- AdminDashboard.jsx
|   |   |   |-- AttendeeDashboard.jsx
|   |   |   |-- LoginPage.jsx
|   |   |   |-- NavigationPage.jsx
|   |   |   |-- ParkingPage.jsx
|   |   |   `-- ServicesPage.jsx
|   |   |-- utils/
|   |   |   `-- api.js
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- index.html
|   |-- vite.config.js
|   |-- package.json
|   `-- package-lock.json
`-- README.md
```

## Demo Credentials

### Attendee
- Email: `fan@stadiumops.ai`
- Password: `fan123`

### Admin
- Email: `admin@stadiumops.ai`
- Password: `admin123`

## Setup Instructions

### 1. Install dependencies

From the project root:

```bash
npm install
```

This installs dependencies for both `backend` and `frontend` using npm workspaces.

### 2. Backend setup

```bash
cd backend
```

Copy the environment template:

```bash
cp .env.example .env
```

On Windows, create `.env` manually if `cp` is not available.

Start the backend:

```bash
npm run dev
```

Backend default URL:

- `http://localhost:4000`

### 3. Frontend setup

```bash
cd frontend
npm run dev
```

Frontend default URL:

- `http://localhost:5173`

## Root-Level Commands

From `physical_event_expression-demo/` you can now run:

```bash
npm run dev:backend
npm run dev:frontend
```

You can also build the frontend from the root:

```bash
npm run build
```

## MySQL Setup

1. Start your MySQL server.
2. Open and run `backend/database/schema.sql`.
3. Run `backend/database/seed.sql`.
4. Update `backend/.env` with your MySQL credentials.
5. Restart the backend.

If MySQL is not available, the backend falls back to demo in-memory data so the app still works for development and presentation.

## API Overview

### Public and authenticated routes
- `POST /api/auth/login`
- `GET /api/health`
- `GET /api/live`
- `GET /api/attendee/dashboard`
- `POST /api/feedback`

### Admin routes
- `GET /api/admin/dashboard`
- `POST /api/admin/alerts`

### WebSocket
- `ws://localhost:4000/ws`

## Security

- JWT-based authentication
- Role-based authorization for admin routes
- Input validation on login, feedback, and alert endpoints
- MySQL-ready backend design with environment-based configuration

## Step-by-Step Implementation Summary

### Step 1. Project scaffolding
- Created separate `frontend` and `backend` applications
- Added package manifests and a Vite frontend setup
- Added backend environment template and SQL folder

### Step 2. Backend system design
- Built an Express API with modular routes
- Added JWT login and authorization middleware
- Added live simulation service for crowd, queue, and parking updates
- Added WebSocket broadcasting for real-time refresh
- Added MySQL connection bootstrap with fallback demo mode

### Step 3. Database design
- Added schema for `Users`, `Tickets`, `CrowdData`, `QueueStatus`, `Notifications`, and `Feedback`
- Added starter seed data aligned with the dashboards
- Seeded two demo accounts for attendee and admin flows

### Step 4. Frontend dashboard implementation
- Built login flow with demo account switching
- Added protected attendee and admin routes
- Added attendee dashboard, crowd navigation page, queue page, parking page, and admin dashboard
- Added live polling and WebSocket refresh logic through shared React context

### Step 5. UI/UX layer
- Built a responsive dashboard layout with a mobile-friendly structure
- Used color-coded operational states for smooth, moderate, and crowded conditions
- Added KPI cards, heatmap blocks, analytics sections, and queue tables

### Step 6. Verification
- Verified the backend syntax with Node.js checks
- Verified the frontend production build with Vite
- Verified backend runtime health and login endpoint with demo credentials

## Verified Commands

### Frontend
```bash
cd frontend
npm run build
```

### Backend checks
```bash
cd backend
node --check src/server.js
```

## Notes

- The current app uses WebSockets plus periodic fetch refresh for a more resilient live data experience.
- MySQL-backed authentication is supported when the database is configured and seeded.
- When MySQL is unavailable, the application still runs in demo mode for local development and demos.
- Google Maps, wearable integrations, RFID, and facial recognition are represented conceptually and can be expanded in a future phase.

## Deliverables Status

- Fully functional frontend: included
- Fully functional backend: included
- Connected MySQL database support: included
- README with setup instructions: included
- Screenshots or demo video: not included yet
- Optional deployment: not included yet
