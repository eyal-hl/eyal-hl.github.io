import { startTransition, useState } from 'react'
import { defaultTheme, showStyleSwitcher } from '../settings'
import { themes, type ThemeId } from '../themes'

const KEY = 'style'
const known = (id: string | null): ThemeId | null => (id !== null && Object.hasOwn(themes, id) ? (id as ThemeId) : null)

function remembered(): ThemeId | null {
  try {
    return known(localStorage.getItem(KEY))
  } catch {
    return null // storage can be blocked
  }
}

/** The style in use: the one in the link (?style=blueprint), else the last one picked, else the default. */
export function useStyle(): [ThemeId, (id: ThemeId) => void] {
  const [style, setStyle] = useState<ThemeId>(() =>
    showStyleSwitcher ? (known(new URLSearchParams(location.search).get(KEY)) ?? remembered() ?? defaultTheme) : defaultTheme,
  )
  const pick = (id: ThemeId) => {
    // A transition keeps the old style on screen until the new one has loaded.
    startTransition(() => setStyle(id))
    history.replaceState(null, '', `?${KEY}=${id}${location.hash}`)
    try {
      localStorage.setItem(KEY, id)
    } catch {
      // It just won't be remembered.
    }
  }
  return [style, pick]
}
