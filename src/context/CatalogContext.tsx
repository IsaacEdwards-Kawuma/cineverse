import { createContext, useContext, useState, useCallback, useEffect, useMemo, useRef, type ReactNode } from 'react'
import {
  staticTitles,
  buildRows,
  getTitleByIdFrom,
  getMoreLikeThisFrom,
} from '../data/content'
import type { Title } from '../types'

const CATALOG_KEY = 'cineverse_catalog'
const CATALOG_API = '/api/catalog'

type CatalogContextValue = {
  titles: Title[]
  setTitles: (titles: Title[]) => void
  getTitleById: (id: string) => Title | undefined
  getRows: () => ReturnType<typeof buildRows>
  getMoreLikeThis: (titleId: string, limit?: number) => Title[]
  showOfTheDay: Title
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

function loadCatalogFromStorage(): Title[] {
  try {
    const raw = localStorage.getItem(CATALOG_KEY)
    if (!raw) return staticTitles
    const parsed = JSON.parse(raw) as Title[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : staticTitles
  } catch {
    return staticTitles
  }
}

async function fetchCatalog(): Promise<Title[] | null> {
  try {
    const res = await fetch(CATALOG_API)
    if (!res.ok) return null
    const data = (await res.json()) as { titles?: unknown }
    const titles = data?.titles
    if (!Array.isArray(titles) || titles.length === 0) return null
    return titles as Title[]
  } catch {
    return null
  }
}

async function saveCatalogToServer(titles: Title[]): Promise<void> {
  try {
    await fetch(CATALOG_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titles }),
    })
  } catch {
    // offline or no server – catalog still saved in localStorage
  }
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [titles, setTitlesState] = useState<Title[]>(loadCatalogFromStorage)
  const initialFetchDone = useRef(false)

  useEffect(() => {
    if (initialFetchDone.current) return
    initialFetchDone.current = true
    fetchCatalog().then((serverTitles) => {
      if (serverTitles && serverTitles.length > 0) {
        setTitlesState(serverTitles)
        localStorage.setItem(CATALOG_KEY, JSON.stringify(serverTitles))
      }
    })
  }, [])

  useEffect(() => {
    const applyCatalog = (serverTitles: Title[] | null) => {
      if (serverTitles && serverTitles.length > 0) {
        setTitlesState(serverTitles)
        localStorage.setItem(CATALOG_KEY, JSON.stringify(serverTitles))
      }
    }
    const onFocus = () => fetchCatalog().then(applyCatalog)
    const interval = setInterval(() => fetchCatalog().then(applyCatalog), 60_000)
    window.addEventListener('focus', onFocus)
    return () => {
      window.removeEventListener('focus', onFocus)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(titles))
  }, [titles])

  const setTitles = useCallback((next: Title[]) => {
    const list = Array.isArray(next) && next.length > 0 ? next : staticTitles
    setTitlesState(list)
    saveCatalogToServer(list)
  }, [])

  const getTitleById = useCallback(
    (id: string) => getTitleByIdFrom(titles, id),
    [titles]
  )

  const getRows = useCallback(() => buildRows(titles), [titles])

  const getMoreLikeThis = useCallback(
    (titleId: string, limit = 6) => getMoreLikeThisFrom(titles, titleId, limit),
    [titles]
  )

  const showOfTheDay = useMemo(
    () => getTitleByIdFrom(titles, 'show-of-the-day') ?? titles[0],
    [titles]
  )

  const value: CatalogContextValue = {
    titles,
    setTitles,
    getTitleById,
    getRows,
    getMoreLikeThis,
    showOfTheDay,
  }

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider')
  return ctx
}
