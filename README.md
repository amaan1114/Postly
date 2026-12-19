# Postly

Postly is a small full-stack social posting app. Users can sign up, sign in, and sign out; browse a feed; create text posts; like posts; and read or add comments. The feed shows each post's author and like/comment counts.

The frontend is built with React, Vite, and Material UI. The backend is an Express API backed by MongoDB, with JWT access and refresh tokens stored in HttpOnly cookies.

## Run locally

### Requirements

- Node.js 20.19+ (or 22.12+) and npm
- MongoDB running locally, or a MongoDB connection URI

### 1. Configure and run the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` if needed:

- `MONGO_URI` should point to your MongoDB instance. The example uses `mongodb://localhost:27017/postly`.
- Set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` to different random values, each at least 32 characters long. For example, run `openssl rand -hex 32` twice and use one output for each secret.
- `PORT` defaults to `3000`. `CLIENT_ORIGINS` defaults to the local Vite URLs.

Start the API in development mode from the `backend` directory:

```bash
npm run dev
```

Use `npm start` to start the API without the development file watcher.

### 2. Configure and run the frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Keep the frontend and backend on `localhost` rather than mixing `localhost` and `127.0.0.1`, so the authentication cookies are sent consistently.

The frontend API URL is configured with `VITE_API_BASE_URL` in `frontend/.env`; its example value is `http://localhost:3000/api`.
