# Render setup – do these steps in order

Follow these to get your app live on Render.

---

## Step 1: Put your code on GitHub

Render needs your code on GitHub. Do this once.

### 1a. Create a GitHub account (if you don’t have one)
- Go to [github.com](https://github.com) and sign up.

### 1b. Create a new repository on GitHub
- Click **+** (top right) → **New repository**.
- **Repository name:** e.g. `cineverse` or `stream-app`.
- Leave **Public** selected.
- **Do not** add a README, .gitignore, or license (you already have them).
- Click **Create repository**. Keep the page open; you’ll need the repo URL.

### 1c. Push this project to GitHub (run in your project folder)

In a terminal (PowerShell or Command Prompt), go to your project folder and run:

```bash
cd "c:\Users\kasac\Desktop\all stuf\CODES\stream app 2"

git init
git add .
git commit -m "Initial commit - CineVerse streaming app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

**Replace** `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and the repo name you chose (e.g. `https://github.com/john/cineverse.git`).

If Git asks for your GitHub login, use a **Personal Access Token** as the password (GitHub → Settings → Developer settings → Personal access tokens → Generate new token).

---

## Step 2: Deploy on Render

### 2a. Sign up at Render
- Go to [render.com](https://render.com).
- Click **Get Started for Free** and sign up (e.g. with your GitHub account).

### 2b. Create a Web Service
- In the Render dashboard, click **New +** → **Web Service**.
- Under **Connect a repository**, find and click **Connect** next to your repo (e.g. `cineverse`). If you don’t see it, click **Configure account** and give Render access to your GitHub repos.
- After connecting, select your repository and click **Connect**.

### 2c. Settings (Render will often fill these from `render.yaml`)
- **Name:** e.g. `cineverse` (your site will be `https://cineverse.onrender.com`).
- **Region:** Choose one close to you.
- **Runtime:** Node.
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Instance type:** Free (or paid if you want a persistent disk later).

### 2d. Environment variable (optional but recommended)
- In the same page, open **Environment** (or **Advanced**).
- Add:
  - **Key:** `NODE_VERSION`
  - **Value:** `20`

### 2e. Deploy
- Click **Create Web Service**. Render will build and deploy (first time may take a few minutes).
- When it’s done, open the URL Render shows (e.g. `https://cineverse.onrender.com`). Your app is live.

---

## Step 3: After it’s live

- **Admin:** Log in with `admin@cineverse.com` / `admin123` and use the Dashboard to add or edit content.
- **Search:** Add your site and sitemap in [Google Search Console](https://search.google.com/search-console) (see **DEPLOY.md**).
- **Persistent data:** If you upgrade to a paid plan and add a disk, set `DATA_DIR` as in **DEPLOY.md** so uploads and catalog are not lost.

---

## Quick links

| What              | Link |
|-------------------|------|
| GitHub            | [github.com](https://github.com) |
| Render dashboard  | [dashboard.render.com](https://dashboard.render.com) |
| Full deploy guide | See **DEPLOY.md** in this project |
