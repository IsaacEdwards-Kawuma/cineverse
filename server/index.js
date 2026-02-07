import express from 'express'
import path from 'path'
import fs from 'fs'
import multer from 'multer'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
const PORT = process.env.PORT || 3000
// Use persistent storage when DATA_DIR is set (e.g. Render disk at /var/data). Otherwise use project folders.
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const CATALOG_FILE = path.join(DATA_DIR, 'data', 'catalog.json')
const ADMIN_SECRET = process.env.ADMIN_SECRET // optional: set in production to protect uploads

app.use(express.json({ limit: '2mb' }))

// Ensure uploads directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })
}

// Multer: store files with safe names (timestamp + original name)
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.bin'
    const base = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9-_]/g, '_')
    const name = `${Date.now()}-${base}${ext}`
    cb(null, name)
  },
})
const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500 MB per file
})

// Optional: require admin secret header for uploads
function uploadGuard(req, res, next) {
  if (!ADMIN_SECRET) return next()
  const key = req.headers['x-admin-secret']
  if (key !== ADMIN_SECRET) {
    return res.status(403).json({ error: 'Unauthorized' })
  }
  next()
}

// Serve uploaded files (public)
app.use('/uploads', express.static(UPLOAD_DIR))

// Upload API: single file, field name "file"
app.post('/api/upload', uploadGuard, (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ error: 'File too large (max 500 MB)' })
      }
      return res.status(400).json({ error: err.message || 'Upload failed' })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }
    const url = `/uploads/${req.file.filename}`
    res.json({ url })
  })
})

// Health check for deploy platforms
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

// Shared catalog: all users see the same titles (including "Recently added")
function readCatalog() {
  try {
    if (fs.existsSync(CATALOG_FILE)) {
      const raw = fs.readFileSync(CATALOG_FILE, 'utf8')
      const data = JSON.parse(raw)
      return Array.isArray(data.titles) ? data.titles : []
    }
  } catch (_) {}
  return []
}

app.get('/api/catalog', (_req, res) => {
  const titles = readCatalog()
  res.json({ titles })
})

app.post('/api/catalog', (req, res) => {
  const titles = req.body?.titles
  if (!Array.isArray(titles)) {
    return res.status(400).json({ error: 'Expected { titles: [...] }' })
  }
  try {
    const dir = path.dirname(CATALOG_FILE)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(CATALOG_FILE, JSON.stringify({ titles }, null, 0), 'utf8')
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: 'Failed to save catalog' })
  }
})

// SEO: robots.txt and sitemap.xml with correct public URL so search engines can find the site
function getBaseUrl(req) {
  const host = req.get('x-forwarded-host') || req.get('host') || 'localhost:3000'
  const proto = req.get('x-forwarded-proto') || (req.secure ? 'https' : 'http')
  return `${proto}://${host}`
}

app.get('/robots.txt', (req, res) => {
  const base = getBaseUrl(req)
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
  )
})

app.get('/sitemap.xml', (req, res) => {
  const base = getBaseUrl(req)
  const pages = ['', '/search', '/login', '/signup', '/mylist', '/notifications', '/profile']
  const urls = pages.map((p) => `  <url><loc>${base}${p || '/'}</loc><changefreq>weekly</changefreq></url>`).join('\n')
  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
  )
})

// In production, serve the Vite build
const distPath = path.join(__dirname, '..', 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  if (fs.existsSync(distPath)) {
    console.log('Serving production build from dist/')
  } else {
    console.log('No dist/ folder – run "npm run build" then "npm start" for production')
  }
})
