# Put CineVerse on the Internet

This guide gets your app online so **anyone in the world can open it in a browser** and **search engines can list it** so people can find it by searching.

---

## 1. Get a public URL (deploy the app)

You need to host the app on a server that gives you a public URL (e.g. `https://your-app-name.onrender.com`).

### Option A: Render (recommended, free tier)

1. **Push your code to GitHub**  
   - Create a repo at [github.com](https://github.com) and push this project.  
   - If you don’t use Git yet: install [Git](https://git-scm.com), then in the project folder run:
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
     git push -u origin main
     ```

2. **Sign up at [render.com](https://render.com)** (free account).

3. **Create a Web Service**  
   - Dashboard → **New +** → **Web Service**.  
   - Connect your GitHub account and select the repo for this project.  
   - Use these settings:
     - **Name:** e.g. `cineverse` (this becomes `https://cineverse.onrender.com`).
     - **Runtime:** Node.  
     - **Build Command:** `npm install && npm run build`  
     - **Start Command:** `npm start`  
     - **Instance type:** Free (optional: upgrade later for always-on and more storage).

4. **Environment (optional)**  
   - In the service → **Environment**:  
     - `NODE_VERSION` = `20` (recommended).  
     - To restrict who can upload: set `ADMIN_SECRET` to a long random string and keep it private.

5. **Secure the admin account (recommended for production)**  
   - The default admin login is in the code (`admin@cineverse.com` / `admin123`). Before going fully public, change it in `src/context/AuthContext.tsx` or add proper backend auth.

6. **Deploy**  
   - Click **Create Web Service**. Render will build and deploy.  
   - When it’s done, your site is live at **https://YOUR-SERVICE-NAME.onrender.com**.

**Note (free tier):** The app may “sleep” after ~15 minutes of no visits. The first visit after that can take 30–60 seconds to wake up. On the free tier, **uploads and catalog can be lost** on redeploy. To **keep your data permanently (no data loss)**, see the section below: **Keep your data – Render persistent disk**.

---

### Keep your data (no data loss) – Render persistent disk

If you use **Render** and want **uploads and catalog saved permanently** (not temporary, not lost on redeploy):

1. In the Render dashboard, open your **Web Service**.
2. Go to the **Disks** tab (or **Settings** → **Disks**).
3. Click **Add Disk**.
4. Set:
   - **Mount Path:** `/data` (or e.g. `/var/data`).
   - **Size:** e.g. 1 GB (or more for lots of videos).
5. Save. Render will redeploy. The disk is persistent: data there survives redeploys and restarts.
6. In the service **Environment** tab, add:
   - **Key:** `DATA_DIR`
   - **Value:** `/data` (same as the mount path from step 4).
7. Redeploy if needed. The app will store **uploads** and **catalog** on that disk, so you **won’t lose your data**.

**Cost:** Persistent disks on Render require a **paid plan** (e.g. Starter at $7/month). The free tier does not support disks.

---

### Option B: Railway

1. Go to [railway.app](https://railway.app) and sign in (e.g. with GitHub).
2. **New Project** → **Deploy from GitHub repo** → choose this project.
3. Railway will detect Node. Set:
   - **Build:** `npm install && npm run build`  
   - **Start:** `npm start`  
4. Open **Settings** → **Networking** → **Generate Domain**. You’ll get a URL like `https://your-app.up.railway.app`.

---

### Option C: Fly.io

1. Install the Fly CLI: [fly.io/docs/hands-on/install-flyctl](https://fly.io/docs/hands-on/install-flyctl/).
2. In the project folder:
   ```bash
   fly launch
   ```
   Follow the prompts (choose a region, don’t add a Postgres DB).
3. Set build/start:
   - In `fly.toml` or the Fly dashboard, set the build to `npm install && npm run build` and start to `npm start`.
4. Deploy:
   ```bash
   fly deploy
   ```
   Your URL will be like `https://your-app-name.fly.dev`.

---

## 2. Make it findable in search (Google, Bing, etc.)

Once your app has a public URL (e.g. `https://cineverse.onrender.com`):

### Submit the site to Google

1. Go to [Google Search Console](https://search.google.com/search-console).  
2. Sign in and click **Add property**.  
3. Choose **URL prefix** and enter your full URL, e.g. `https://cineverse.onrender.com`.  
4. Verify ownership (e.g. HTML tag in your site, or DNS record – use the method that fits your host).  
5. After verification, go to **URL Inspection** or **Sitemaps**.  
6. Submit your sitemap: `https://YOUR-SITE-URL/sitemap.xml`  
   (e.g. `https://cineverse.onrender.com/sitemap.xml`).  
7. Use **Request indexing** for the homepage (`/`) so Google crawls it sooner.

Your app already sends:

- **robots.txt** at `/robots.txt` (allows crawlers and points to the sitemap).  
- **sitemap.xml** at `/sitemap.xml` (main pages: home, search, login, etc.).  
- **Meta description and Open Graph** tags in the HTML so search results and shared links look good.

### Optional: Bing and others

- **Bing:** [Bing Webmaster Tools](https://www.bing.com/webmasters) → add your site and submit the same sitemap URL.  
- Other search engines often pick up the site once it’s in Google and linked from elsewhere.

---

## 3. Share the link

- Send your live URL to friends or post it (e.g. social media, blog).  
- Anyone can open it, browse, search, and watch what you’ve uploaded (and you can manage content from the admin account).

---

## Quick checklist

| Step | Action |
|------|--------|
| 1 | Code pushed to GitHub |
| 2 | Web service created on Render (or Railway / Fly.io) with `npm install && npm run build` and `npm start` |
| 3 | Live URL works in the browser |
| 4 | Google Search Console: add property, verify, submit sitemap `https://YOUR-URL/sitemap.xml` |
| 5 | Share the URL so people can visit and search for your site |

After this, your app is **on the internet** and **discoverable via search** so people from various places can find it and watch what you upload.
