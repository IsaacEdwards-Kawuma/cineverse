# CineVerse – StreamFlix-style Movie Streaming App

A premium movie and series streaming UI inspired by your brief: **adaptive curation**, mood-based discovery, and a Netflix-like experience. The app name used here is **CineVerse** with the tagline *"Your story, streaming."*

## Features Implemented

- **Personalized homepage**  
  Hero “Show of the Day,” Continue Watching, and multiple horizontal rows (Because You Watched, Under 90-Minute Escapes, The Great Rewatchables, Hidden Gems, Visually Stunning & Dialogue-Light).

- **“I’m Feeling…” selector**  
  Mood-based discovery: **Awe**, **Laugh**, **Think**, **Thrill**, **Comfort**. Choosing a mood refreshes the first row with titles that match that vibe.

- **Title detail page**  
  For each title: backdrop, poster, description, **Mood Pill** (e.g. `80% Dark, 60% Emotional, 90% Suspenseful`), **Deep Dive** (Director’s other works, thematic collections, behind-the-scenes, cultural analysis), and **More Like This** carousel.

- **Play video**  
  Click **Play** on the hero or any title detail to open a full-screen player (sample video). Controls: play/pause, progress bar, ±10 s skip, volume, fullscreen, exit.

- **Search & filters**  
  Search by name or genre; filter by **Type** (All / Movies / TV & Series) and **Genre** with clear selected states (red ring for type, amber for “All genres”, emerald for genre pills).

- **Separate admin dashboard (superuser only)**  
  Log in as **admin@cineverse.com** / **admin123** to get admin rights. You are redirected to the **Admin Dashboard** (`/admin`), which is a separate area from the main app:
  - **Dashboard** — Overview: total titles, movies vs series, content rows, top genres, quick links to Catalog and Analytics.
  - **Catalog** — View the full database (table), add movies/series, edit any title (name, type, description, year, genres, duration, director), delete titles, reset catalog to default. For **video**, **poster**, and **backdrop** you can either **use a URL** (paste a link) or **upload from your computer** (choose a file). Changes are stored in `localStorage`; uploaded files are stored on the server and served at `/uploads/`.
  - **Analytics** — Statistics and analysis: mock total views, views by type (movies/series), views by genre, top 10 titles by views, catalog summary.
  - Sidebar: Dashboard, Catalog, Analytics, “Back to site” (return to main app), Sign out.  
  Normal users never see the Dashboard link or the admin area; they only have watch, search, My List, Notifications, and Profile.

- **User vs admin**  
  **Normal users**: Home, My List, Search, Notifications, Profile. They watch content and manage their list only.  
  **Admins**: Same nav plus **Dashboard**; clicking it opens the admin layout (sidebar + Dashboard/Catalog/Analytics). After admin login, redirect is to `/admin`; after normal login, redirect is to home or the requested page.

- **Sample data**  
  Fictional titles and rows (e.g. *Midnight Run*, *Aurora*, *Golden Hour*, *Chronicle*, horror, series, TV shows) with placeholder artwork via Picsum.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **React Router**
- **Tailwind CSS 4**

## Run the app

**Frontend only (no file upload):**
```bash
npm install
npm run dev
```
Open the URL shown (e.g. `http://localhost:5173`).

**With admin file upload (run both):**
- Terminal 1: `npm run dev:server` — API and uploads on port 3000
- Terminal 2: `npm run dev` — Vite on 5173, proxies `/api` and `/uploads` to the server

## Build and run for production (hosting online)

```bash
npm run build
npm start
```

This serves the built app and the upload API on `PORT` (default 3000). Set `PORT` in your environment when deploying.

**Put the app on the internet so people can search and watch:**

- See **[DEPLOY.md](./DEPLOY.md)** for step-by-step instructions to:
  1. **Deploy** to Render, Railway, or Fly.io and get a public URL.
  2. **Submit the site to Google** (and optionally Bing) so people can find it by searching.
  3. Share the link so anyone can open it from anywhere.

- The repo includes **`render.yaml`**: on [Render](https://render.com), connect the repo and Render will use this file to set build/start commands automatically.

- The server serves **`/robots.txt`** and **`/sitemap.xml`** with the correct URL so search engines can crawl and index the site.

## Project structure

- `src/components/` – NavBar, Hero, ContentRow, TitleCard, MoodSelector
- `src/pages/` – Home, TitleDetail, Profile
- `src/data/content.ts` – Titles, rows, moods, Deep Dive and “more like this” data
- `src/types.ts` – Shared types for titles, rows, moods

The app can run as **front-end only** (catalog in `localStorage`) or with the included **Node server** for file uploads and hosting: admins can add content via URL or by uploading files from their computer; once deployed online, anyone can visit the URL, search, and watch what you’ve added.
