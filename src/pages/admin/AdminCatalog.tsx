import { useState, useRef } from 'react'
import { useCatalog } from '../../context/CatalogContext'
import { useNotifications } from '../../context/NotificationsContext'
import { staticTitles } from '../../data/content'
import type { Title } from '../../types'

type MediaSource = 'url' | 'file'

async function uploadFile(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)
  let res: Response
  try {
    res = await fetch('/api/upload', { method: 'POST', body: formData })
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Network error'
    if (msg.includes('fetch') || msg.includes('Failed') || msg.includes('NetworkError') || msg.includes('Load')) {
      throw new Error('Upload server not reachable. Start it in another terminal: npm run dev:server')
    }
    throw new Error(msg)
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error || `Upload failed: ${res.status}`)
  }
  const data = (await res.json()) as { url: string }
  if (!data.url) throw new Error('Server did not return a URL')
  return data.url
}

export function AdminCatalog() {
  const { titles, setTitles } = useCatalog()
  const { addNotification } = useNotifications()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [addMode, setAddMode] = useState(false)
  const [form, setForm] = useState<Partial<Title>>({})
  const [message, setMessage] = useState('')
  const [videoSource, setVideoSource] = useState<MediaSource>('url')
  const [posterSource, setPosterSource] = useState<MediaSource>('url')
  const [backdropSource, setBackdropSource] = useState<MediaSource>('url')
  const [uploading, setUploading] = useState<{ video?: boolean; poster?: boolean; backdrop?: boolean }>({})
  const [uploadError, setUploadError] = useState('')
  const videoInputRef = useRef<HTMLInputElement>(null)
  const posterInputRef = useRef<HTMLInputElement>(null)
  const backdropInputRef = useRef<HTMLInputElement>(null)

  function startEdit(t: Title) {
    setEditingId(t.id)
    setForm({ ...t })
  }

  function cancelEdit() {
    setEditingId(null)
    setAddMode(false)
    setForm({})
    setMessage('')
    setUploadError('')
    setVideoSource('url')
    setPosterSource('url')
    setBackdropSource('url')
  }

  async function handleFileUpload(
    file: File,
    field: 'videoUrl' | 'posterUrl' | 'backdropUrl',
    key: 'video' | 'poster' | 'backdrop'
  ) {
    setUploadError('')
    setUploading((u) => ({ ...u, [key]: true }))
    try {
      const url = await uploadFile(file)
      setForm((f) => ({ ...f, [field]: url }))
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : 'Upload failed')
    } finally {
      setUploading((u) => ({ ...u, [key]: false }))
    }
  }

  function handleSave() {
    if (!editingId || !form.name || !form.genres?.length) {
      setMessage('Name and at least one genre are required.')
      return
    }
    const updated = { ...titles.find((t) => t.id === editingId), ...form } as Title
    if (updated.posterUrl === '') updated.posterUrl = `https://picsum.photos/seed/${editingId}/300/450`
    if (updated.backdropUrl === '') updated.backdropUrl = `https://picsum.photos/seed/b${editingId}/1280/720`
    const next = titles.map((t) => (t.id === editingId ? updated : t))
    setTitles(next)
    setMessage('Saved.')
    setEditingId(null)
    setAddMode(false)
    setForm({})
  }

  function handleAdd() {
    if (!form.name?.trim()) {
      setMessage('Name is required.')
      return
    }
    const newId = `new-${Date.now()}`
    const name = form.name || 'New Title'
    const newTitle: Title = {
      id: newId,
      name,
      type: (form.type as Title['type']) || 'movie',
      description: form.description || '',
      year: form.year ?? new Date().getFullYear(),
      posterUrl: (form.posterUrl?.trim()) || `https://picsum.photos/seed/${newId}/300/450`,
      backdropUrl: (form.backdropUrl?.trim()) || `https://picsum.photos/seed/b${newId}/1280/720`,
      videoUrl: form.videoUrl?.trim() || undefined,
      genres: form.genres ?? ['Drama'],
      duration: form.duration,
      director: form.director,
      addedAt: Date.now(),
    }
    setTitles([...titles, newTitle])
    addNotification({
      type: 'admin_upload',
      title: 'New title added',
      body: `${name} has been added to the catalog. Watch it now!`,
      link: `/title/${newId}`,
    })
    setAddMode(false)
    setEditingId(null)
    setForm({})
    setMessage('Added. All users will see a notification.')
  }

  function handleDelete(id: string) {
    if (!confirm('Remove this title from the catalog?')) return
    setTitles(titles.filter((t) => t.id !== id))
    if (editingId === id) cancelEdit()
    setMessage('Removed.')
  }

  function resetToDefault() {
    if (!confirm('Reset catalog to default? This cannot be undone.')) return
    setTitles(staticTitles)
    cancelEdit()
    setMessage('Catalog reset to default.')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Catalog</h1>
        <button
          type="button"
          onClick={resetToDefault}
          className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/20"
        >
          Reset to default
        </button>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-emerald-500/20 border border-emerald-500/50 px-4 py-2 text-emerald-300 text-sm">
          {message}
        </div>
      )}

      <div className="mb-6">
        <button
          type="button"
          onClick={() => { setAddMode(true); setForm({ name: '', type: 'movie', genres: ['Drama'], year: new Date().getFullYear() }); setEditingId(null); setMessage(''); }}
          className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500"
        >
          + Add new title
        </button>
      </div>

      {(editingId || addMode) && (
        <div className="rounded-xl border border-white/20 bg-white/5 p-6 mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">
            {editingId ? 'Edit title' : 'New title'}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm text-white/70 mb-1">Name</label>
              <input
                type="text"
                value={form.name ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Type</label>
              <select
                value={form.type ?? 'movie'}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Title['type'] }))}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              >
                <option value="movie">Movie</option>
                <option value="series">Series</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-white/70 mb-1">Description</label>
              <textarea
                value={form.description ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={2}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Year</label>
              <input
                type="number"
                value={form.year ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, year: parseInt(e.target.value, 10) || undefined }))}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Genres (comma-separated)</label>
              <input
                type="text"
                value={Array.isArray(form.genres) ? form.genres.join(', ') : ''}
                onChange={(e) => setForm((f) => ({ ...f, genres: e.target.value.split(',').map((g) => g.trim()).filter(Boolean) }))}
                placeholder="Drama, Thriller"
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Duration</label>
              <input
                type="text"
                value={form.duration ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                placeholder="1h 30m or 8 episodes"
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Director</label>
              <input
                type="text"
                value={form.director ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, director: e.target.value }))}
                className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white"
              />
            </div>
            <div className="sm:col-span-2 border-t border-white/15 pt-4 mt-2">
              <p className="text-sm font-medium text-white/80 mb-3">Media (optional)</p>
              <p className="text-xs text-white/50 mb-3">Use a URL or upload a file from your computer. Leave blank to use auto-generated placeholders.</p>
              {uploadError && (
                <p className="text-sm text-red-400 mb-2">{uploadError}</p>
              )}
            </div>
            {/* Video: URL or file */}
            <div className="sm:col-span-2">
              <label className="block text-sm text-white/70 mb-2">Video (stream link)</label>
              <div className="flex gap-4 mb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="videoSource"
                    checked={videoSource === 'url'}
                    onChange={() => setVideoSource('url')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Use URL</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="videoSource"
                    checked={videoSource === 'file'}
                    onChange={() => setVideoSource('file')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Upload from computer</span>
                </label>
              </div>
              {videoSource === 'url' ? (
                <input
                  type="url"
                  value={form.videoUrl ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, videoUrl: e.target.value }))}
                  placeholder="https://... (e.g. from your CDN or other source)"
                  className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white placeholder-white/40"
                />
              ) : (
                <div className="flex items-center gap-3">
                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) handleFileUpload(f, 'videoUrl', 'video')
                      e.target.value = ''
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    disabled={uploading.video}
                    className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/20 disabled:opacity-50"
                  >
                    {uploading.video ? 'Uploading…' : 'Choose video file'}
                  </button>
                  {form.videoUrl && <span className="text-white/60 text-sm truncate max-w-[200px]">Uploaded</span>}
                </div>
              )}
              <p className="text-xs text-white/50 mt-1">When users press Play, this is used. Omit to use the default sample video.</p>
              {videoSource === 'file' && (
                <p className="text-xs text-amber-400/90 mt-1">Make sure the upload server is running: open a second terminal and run <code className="bg-white/10 px-1 rounded">npm run dev:server</code></p>
              )}
            </div>
            {/* Poster: URL or file */}
            <div className="sm:col-span-2">
              <label className="block text-sm text-white/70 mb-2">Poster image (cover)</label>
              <div className="flex gap-4 mb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="posterSource"
                    checked={posterSource === 'url'}
                    onChange={() => setPosterSource('url')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Use URL</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="posterSource"
                    checked={posterSource === 'file'}
                    onChange={() => setPosterSource('file')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Upload from computer</span>
                </label>
              </div>
              {posterSource === 'url' ? (
                <input
                  type="url"
                  value={form.posterUrl ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, posterUrl: e.target.value }))}
                  placeholder="https://... (image URL for the title card)"
                  className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white placeholder-white/40"
                />
              ) : (
                <div className="flex items-center gap-3">
                  <input
                    ref={posterInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) handleFileUpload(f, 'posterUrl', 'poster')
                      e.target.value = ''
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => posterInputRef.current?.click()}
                    disabled={uploading.poster}
                    className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/20 disabled:opacity-50"
                  >
                    {uploading.poster ? 'Uploading…' : 'Choose image'}
                  </button>
                  {form.posterUrl && <span className="text-white/60 text-sm truncate max-w-[200px]">Uploaded</span>}
                </div>
              )}
              <p className="text-xs text-white/50 mt-1">Image for the title card. Leave blank for auto-generated.</p>
            </div>
            {/* Backdrop: URL or file */}
            <div className="sm:col-span-2">
              <label className="block text-sm text-white/70 mb-2">Backdrop image (banner)</label>
              <div className="flex gap-4 mb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="backdropSource"
                    checked={backdropSource === 'url'}
                    onChange={() => setBackdropSource('url')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Use URL</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="backdropSource"
                    checked={backdropSource === 'file'}
                    onChange={() => setBackdropSource('file')}
                    className="accent-amber-500"
                  />
                  <span className="text-white/90">Upload from computer</span>
                </label>
              </div>
              {backdropSource === 'url' ? (
                <input
                  type="url"
                  value={form.backdropUrl ?? ''}
                  onChange={(e) => setForm((f) => ({ ...f, backdropUrl: e.target.value }))}
                  placeholder="https://... (wide image for detail page)"
                  className="w-full rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-white placeholder-white/40"
                />
              ) : (
                <div className="flex items-center gap-3">
                  <input
                    ref={backdropInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) handleFileUpload(f, 'backdropUrl', 'backdrop')
                      e.target.value = ''
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => backdropInputRef.current?.click()}
                    disabled={uploading.backdrop}
                    className="rounded-lg border border-amber-500/60 px-4 py-2 text-sm font-medium text-amber-400 hover:bg-amber-500/20 disabled:opacity-50"
                  >
                    {uploading.backdrop ? 'Uploading…' : 'Choose image'}
                  </button>
                  {form.backdropUrl && <span className="text-white/60 text-sm truncate max-w-[200px]">Uploaded</span>}
                </div>
              )}
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            {editingId ? (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
                >
                  Save changes
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg bg-white/15 px-4 py-2 text-sm text-white hover:bg-white/25"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
              >
                Add to catalog
              </button>
            )}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-white/15 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/20 bg-white/5">
              <th className="p-3 text-sm font-semibold text-white/90">Poster</th>
              <th className="p-3 text-sm font-semibold text-white/90">Name</th>
              <th className="p-3 text-sm font-semibold text-white/90">Type</th>
              <th className="p-3 text-sm font-semibold text-white/90">Year</th>
              <th className="p-3 text-sm font-semibold text-white/90">Genres</th>
              <th className="p-3 text-sm font-semibold text-white/90">Actions</th>
            </tr>
          </thead>
          <tbody>
            {titles.map((t) => (
              <tr key={t.id} className="border-b border-white/10 hover:bg-white/5">
                <td className="p-2">
                  <img src={t.posterUrl} alt="" className="h-14 w-10 object-cover rounded" />
                </td>
                <td className="p-3 font-medium text-white">{t.name}</td>
                <td className="p-3 text-white/80 capitalize">{t.type}</td>
                <td className="p-3 text-white/80">{t.year}</td>
                <td className="p-3 text-white/70 text-sm">{t.genres.join(', ')}</td>
                <td className="p-3">
                  <button
                    type="button"
                    onClick={() => startEdit(t)}
                    className="text-amber-400 hover:text-amber-300 text-sm font-medium mr-3"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t.id)}
                    className="text-white/60 hover:text-red-400 text-sm font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
