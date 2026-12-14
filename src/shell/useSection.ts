import { useEffect, useState } from 'react'
import type { Project } from '../content/types'
import type { SectionId, Site } from '../site/site'

/** The open tab and project story, kept in the address (#projects/red-light-rng), so it survives a reload, a shared link and a change of style. */
export function useSection({ sections, projects, profile }: Site): { section: SectionId; project?: Project } {
  const [hash, setHash] = useState(location.hash)
  const [sectionId, projectId] = hash.slice(1).split('/')
  const section = sections.find((s) => s.id === sectionId)?.id ?? sections[0].id
  const project = section === 'projects' ? projects.find((p) => p.story && p.id === projectId) : undefined

  useEffect(() => {
    const onChange = () => {
      setHash(location.hash)
      scrollTo(0, 0)
    }
    addEventListener('hashchange', onChange)
    return () => removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    const label = project?.name ?? sections.find((s) => s.id === section)?.label
    document.title = section === sections[0].id ? profile.name : `${label} | ${profile.name}`
  }, [section, project, sections, profile])

  return { section, project }
}
