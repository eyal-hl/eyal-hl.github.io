import { useEffect, useState } from 'react'
import type { SectionId, Site } from '../site/site'

/** The open tab, kept in the address (#projects), so it survives a reload, a shared link and a change of style. */
export function useSection({ sections, profile }: Site): SectionId {
  const read = () => sections.find((s) => `#${s.id}` === location.hash)?.id ?? sections[0].id
  const [section, setSection] = useState(read)

  useEffect(() => {
    const onChange = () => {
      setSection(read())
      scrollTo(0, 0)
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  })

  useEffect(() => {
    const label = sections.find((s) => s.id === section)?.label
    document.title = section === sections[0].id ? profile.name : `${label} | ${profile.name}`
  }, [section, sections, profile])

  return section
}
