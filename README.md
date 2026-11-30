# StudyMate AI

StudyMate AI is a study companion web app with account registration and sign-in, a dashboard, an AI tutor, document tools, study plans, and profile settings. It is built with React and Vite on the frontend and Node.js, Express, and MongoDB on the backend.

## Technology

- Frontend: React 19, Vite, React Router, Tailwind CSS
- Backend: Node.js, Express 5, MongoDB with Mongoose
- AI providers: Google Gemini and Groq SDKs

## Requirements

- Node.js 22 or newer and npm
- A MongoDB connection string
- A Gemini API key for the AI tutor
- Groq API key if using features configured to use Groq

## Setup

Open two terminals from the repository root.

### 1. Configure the backend

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/studymate
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1d
GROQ_API_KEY=your-groq-api-key
GEMINI_API_KEY=your-gemini-api-key
```

Use your own MongoDB URI and provider keys. Keep `.env` files private and do not commit secrets.

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API listens on `http://localhost:5000` by default. Check `http://localhost:5000/api/health` to confirm it is running.

### 2. Configure the frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Then install dependencies and start Vite:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. Keep the backend running in its terminal as well. The frontend sends credentialed requests to the API, so `CLIENT_URL` must match the frontend origin.

## API routes

All API endpoints are under `/api`.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/health` | API health check |
| `POST` | `/auth/register` | Register an account |
| `POST` | `/auth/login` | Sign in |
| `POST` | `/auth/logout` | Sign out |
| `GET` | `/auth/profile` | Get the signed-in user's profile (requires authentication) |
| `POST` | `/ai/ask` | Ask the AI tutor (requires authentication) |

Authentication uses an HTTP-only cookie. Send requests with credentials enabled when calling protected routes from a browser.

## Available scripts

Run scripts from the matching directory:

| Directory | Command | Purpose |
| --- | --- | --- |
| `backend` | `npm run dev` | Start the API with Nodemon |
| `backend` | `npm start` | Start the API with Node.js |
| `frontend` | `npm run dev` | Start the Vite development server |
| `frontend` | `npm run build` | Build the frontend for production |
| `frontend` | `npm run preview` | Preview the production build locally |
| `frontend` | `npm run lint` | Run Oxlint |

## Troubleshooting

- **MongoDB connection fails:** Check that MongoDB is reachable and `MONGODB_URI` is correct.
- **Browser reports a CORS error:** Set `CLIENT_URL` to the exact frontend origin, including scheme and port, then restart the backend.
- **AI requests fail:** Confirm the required provider API key is present in `backend/.env` and that the provider account is available.
- **Frontend cannot reach the API:** Check `VITE_API_URL`, ensure the backend is running, and restart Vite after changing frontend environment variables.
