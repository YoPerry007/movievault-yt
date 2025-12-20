# MovieVault Deployment Guide

Your project is now configured for deployment on Render (Backend) and Netlify (Frontend).

## 1. Backend Deployment (Render)

1.  **Create a New Web Service** on Render.
2.  **Connect your GitHub Repository**.
3.  **Root Directory**: `backend`
4.  **Runtime**: `Python 3`
5.  **Build Command**: `pip install -r requirements.txt`
6.  **Start Command**: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app --bind 0.0.0.0:$PORT`
7.  **Environment Variables**:
    *   `TMDB_API_TOKEN`: Your TMDB API Token (find it in `backend/.env`).

## 2. Frontend Deployment (Netlify)

1.  **Create a New Site** on Netlify.
2.  **Connect your GitHub Repository**.
3.  **Base Directory**: `frontend`
4.  **Build Command**: `npm run build`
5.  **Publish Directory**: `dist` (Note: `netlify.toml` is now inside the `frontend` folder).
6.  **Environment Variables**:
    *   `VITE_API_BASE_URL`: `https://movievault-yt.onrender.com/api` (Replace with your actual Render URL if different).

## Note on CORS
The backend is currently configured to allow all origins (`allow_origins=["*"]`). In a professional production environment, you should change this to only allow your Netlify domain in `backend/main.py`.
