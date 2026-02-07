import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

const MYLIST_KEY = 'cineverse_mylist'

type MyListContextValue = {
  listIds: string[]
  add: (id: string) => void
  remove: (id: string) => void
  toggle: (id: string) => void
  isInList: (id: string) => boolean
}

const MyListContext = createContext<MyListContextValue | null>(null)

function loadList(): string[] {
  try {
    const raw = localStorage.getItem(MYLIST_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function MyListProvider({ children }: { children: ReactNode }) {
  const [listIds, setListIds] = useState<string[]>(loadList)

  useEffect(() => {
    localStorage.setItem(MYLIST_KEY, JSON.stringify(listIds))
  }, [listIds])

  const add = useCallback((id: string) => {
    setListIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const remove = useCallback((id: string) => {
    setListIds((prev) => prev.filter((x) => x !== id))
  }, [])

  const toggle = useCallback((id: string) => {
    setListIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }, [])

  const isInList = useCallback(
    (id: string) => listIds.includes(id),
    [listIds]
  )

  const value: MyListContextValue = {
    listIds,
    add,
    remove,
    toggle,
    isInList,
  }

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>
}

export function useMyList() {
  const ctx = useContext(MyListContext)
  if (!ctx) throw new Error('useMyList must be used within MyListProvider')
  return ctx
}
