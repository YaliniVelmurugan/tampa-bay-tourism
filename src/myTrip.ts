// The visitor's saved list ("My trip").
//
// Navigation here is a full page load, so React state alone loses the list the moment someone opens
// another page. It is kept in localStorage instead: it survives navigation and a closed tab, stays
// on the visitor's own device, and never reaches a server. The privacy page says exactly this.

import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'tampa-bay:my-trip'

function read(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    // Private browsing, a full store, or something else wrote nonsense under this key.
    return []
  }
}

function write(titles: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(titles))
  } catch {
    // Saving is a convenience; if the browser refuses, the list just lasts for this page.
  }
}

/**
 * The saved list and the two operations pages need. Entries are listing titles, so a saved item can
 * be matched back to the search index on the trip page.
 */
export function useMyTrip() {
  const [saved, setSaved] = useState<string[]>([])

  // Read after mount rather than during render, so the first paint matches on every browser.
  useEffect(() => {
    setSaved(read())

    // Another tab of the same site changed the list.
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setSaved(read())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const toggle = useCallback((title: string) => {
    setSaved((current) => {
      const next = current.includes(title) ? current.filter((item) => item !== title) : [...current, title]
      write(next)
      return next
    })
  }, [])

  const remove = useCallback((title: string) => {
    setSaved((current) => {
      const next = current.filter((item) => item !== title)
      write(next)
      return next
    })
  }, [])

  return { saved, toggle, remove }
}
