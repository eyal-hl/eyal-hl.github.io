import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '../content/types'
import type { SectionId, Site, TextPart } from '../site/site'
import story from './story.module.css'

export interface ThemeProps {
  site: Site
  section: SectionId
  /** The project whose story is open, on the projects tab. */
  project?: Project
}

export function Tabs({ site, section, className }: ThemeProps & { className?: string }) {
  return (
    <nav className={className} aria-label={site.labels.navigation}>
      {site.sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} aria-current={s.id === section ? 'page' : undefined}>
          {s.label}
        </a>
      ))}
    </nav>
  )
}

/** A project's card: a link when there's something to open. */
export function ProjectCard({ project, className, children }: { project: Project; className: string; children: ReactNode }) {
  return project.url ? <a className={className} href={project.url}>{children}</a> : <div className={className}>{children}</div>
}

/** A project's own page. The style supplies its heading looks, the rest takes on the style's font and colours. */
export function ProjectStory({ site, project, title, subtitle }: { site: Site; project: Project; title: string; subtitle: string }) {
  if (!project.story) return null
  const { text, pictures, note } = project.story
  return (
    <>
      <p className={story.back}><a href="#projects">{site.labels.backToProjects}</a></p>
      <h1 className={title}>{project.name}</h1>
      <div className={story.text}>{text.map((t) => <p key={t}>{t}</p>)}</div>
      <div className={story.pictures}>
        {pictures.map((p, i) => (
          <figure key={i}>
            <img src={p.image} width={p.width} height={p.height} alt="" />
            <figcaption>
              <h2 className={subtitle}>{p.title}</h2>
              <p>{p.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      {note && <p className={story.note}>{note}</p>}
    </>
  )
}

export function Icon({ project, size, strokeWidth }: { project: Project; size: number; strokeWidth: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={project.icon} />
    </svg>
  )
}

export const ownColors = ({ colors }: Project): CSSProperties => ({ background: colors.background, color: colors.foreground })

/** Text that is a link when it has somewhere to go. */
export function MaybeLink({ part, className }: { part: TextPart; className?: string }) {
  if (part.url) return <a className={className} href={part.url}>{part.text}</a>
  return className ? <span className={className}>{part.text}</span> : <>{part.text}</>
}

export function SentenceText({ parts }: { parts: TextPart[] }) {
  return parts.map((part, i) => <MaybeLink key={i} part={part} />)
}

export const contactPart = ({ label, url }: Site['contact'][number]): TextPart => ({ text: label, url })
