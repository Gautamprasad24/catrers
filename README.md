# CaterSearch - Catering Search Platform

A full-stack catering discovery app built with a Node.js/Express backend, MongoDB, and a Next.js frontend.

## Features

- Search caterers by name.
- Filter by price range.
- Sort by rating, price, or name.
- Add a new caterer from the UI.
- Store caterer data in MongoDB.
- Responsive frontend with animated cards and modal interactions.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 14, React 18 |
| Styling | Tailwind CSS |
| Animation | Framer Motion, GSAP |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |

## Project Structure

```text
catering-platform/
  backend/
    config/
    data/
    middleware/
    routes/
    scripts/
    server.js
    package.json
    .env.example
  frontend/
    src/
      app/
      components/
    next.config.js
    tailwind.config.js
    package.json
    .env.example
```

## Prerequisites

- Node.js 18 or newer.
- npm.
- MongoDB locally, or a free MongoDB Atlas cluster.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/catering-platform.git
cd catering-platform
```

If you are running the project before publishing it to GitHub, open this project folder directly.

### 2. Configure the backend

```bash
cd backend
npm install
copy .env.example .env
```

For macOS/Linux, use:

```bash
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/catering-platform
FRONTEND_URL=http://localhost:3000
```

Start the backend:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
copy .env.example .env.local
```

For macOS/Linux, use:

```bash
cp .env.example .env.local
```

Edit `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open:

```text
http://localhost:3000/caterers
```

## Seed Data

To import the caterer seed data into MongoDB:

```bash
cd backend
npm run seed
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Backend health check |
| GET | `/api/caterers` | Get all caterers |
| GET | `/api/caterers/:id` | Get one caterer |
| POST | `/api/caterers` | Add a caterer |

Example request:

```bash
curl -X POST http://localhost:5000/api/caterers \
  -H "Content-Type: application/json" \
  -d '{"name":"Spice Garden Catering","location":"Mumbai","pricePerPlate":650,"cuisines":["North Indian","Mughlai"],"rating":4.8}'
```

## Free Deployment Plan

Use these free services:

- GitHub: host the code repository.
- MongoDB Atlas Free Cluster: host the database.
- Render Free Web Service: host the backend.
- Vercel Hobby Plan: host the frontend.

EC2 is not the best free choice here because AWS usually requires billing details and the free tier can still create charges if limits are exceeded. Render is simpler for a free student/demo submission.

## Deploy the Backend on Render

1. Push this project to GitHub.
2. Create a free account at Render.
3. Click `New` -> `Web Service`.
4. Connect your GitHub repository.
5. Use these settings:

```text
Root Directory: backend
Build Command: npm install
Start Command: npm start
Instance Type: Free
```

6. Add environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
FRONTEND_URL=https://your-vercel-app.vercel.app
```

7. Deploy and copy the backend URL, for example:

```text
https://catering-platform-api.onrender.com
```

## Deploy the Frontend on Vercel

1. Create a free account at Vercel.
2. Click `Add New` -> `Project`.
3. Import the GitHub repository.
4. Use these settings:

```text
Root Directory: frontend
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
```

5. Add this environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-render-backend-url.onrender.com
```

6. Deploy and open the Vercel URL.

## MongoDB Atlas Free Setup

1. Create a MongoDB Atlas account.
2. Create a free cluster.
3. Create a database user.
4. Add network access for Render. For a demo, `0.0.0.0/0` is easiest.
5. Copy the connection string.
6. Use that string as `MONGODB_URI` in Render.

## Publish to GitHub

Run these commands from the project root:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/catering-platform.git
git push -u origin main
```

Before pushing, create an empty repository named `catering-platform` on GitHub.

## Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start backend with nodemon |
| `npm start` | Start backend normally |
| `npm run seed` | Import seed caterer data |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build frontend for production |
| `npm start` | Start production frontend server |
| `npm run lint` | Run Next.js linting |

## Submission Checklist

- Code pushed to GitHub.
- README included with setup steps.
- Backend deployed on Render, or local setup clearly documented.
- Frontend deployed on Vercel, or local setup clearly documented.
- Environment variables configured in both services.
- GitHub repository link submitted.
