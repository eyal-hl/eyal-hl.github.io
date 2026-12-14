import * as content from '../content'
import type { Fact, Project, Sentence } from '../content/types'

export type SectionId = keyof typeof content.labels.sections

export interface TextPart {
  text: string
  url?: string
}

/** What a style gets to draw: the content with blanks dealt with and links looked up. */
export interface Site {
  profile: typeof content.profile
  intro: string
  introSentence: TextPart[]
  emojiCredit: TextPart[]
  about: { id: string; text: string }[]
  projects: Project[]
  /** `title` is the role and the place together. Any of the texts can be empty. */
  jobs: { id: string; years: string; title: string; summary: string }[]
  skills: string[]
  cvFile: string | null
  posts: { id: string; title: string; summary: string }[]
  contact: { id: string; label: string; url?: string }[]
  labels: typeof content.labels
  /** The tabs that have something in them, in order. */
  sections: { id: SectionId; label: string }[]
}

/**
 * @param preview true while developing: blanks show as [hints] and drafts are listed.
 *                false for the published site: both are left out, along with any tab they leave empty.
 */
export function buildSite(preview: boolean): Site {
  const { labels, profile, intro, skills, cvFile } = content
  const projects = content.projects
    .filter((p) => !p.onHold)
    .map((p) => ({ ...p, url: p.url ?? (p.story && `#projects/${p.id}`) }))

  const read = (fact: Fact): string => (typeof fact === 'string' ? fact : preview ? `[${fact.blank}]` : '')

  const resolve = (sentence: Sentence): TextPart[] =>
    sentence.map((part) => {
      if (typeof part === 'string') return { text: part }
      const project = projects.find((p) => p.id === part.project)
      if (!project) throw new Error(`The content links to a project that doesn't exist or is on hold: ${part.project}`)
      return { text: part.text ?? project.name, url: project.url }
    })

  const jobs = content.jobs
    .map((job, i) => ({
      id: String(i),
      years: read(job.years),
      title: [read(job.role), read(job.place)].filter(Boolean).join(', '),
      summary: read(job.summary),
    }))
    .filter((job) => job.title)
  const posts = content.posts.filter((post) => preview || !post.draft).map(({ id, title, summary }) => ({ id, title, summary }))

  const isEmpty: Partial<Record<SectionId, boolean>> = { experience: !jobs.length && !cvFile, blog: !posts.length }
  const sections = (Object.keys(labels.sections) as SectionId[])
    .filter((id) => !isEmpty[id])
    .map((id) => ({ id, label: labels.sections[id] }))

  return {
    profile,
    intro,
    introSentence: resolve(content.introSentence),
    emojiCredit: resolve(content.emojiCredit),
    about: content.about.map(({ id, text }) => ({ id, text: read(text) })).filter((p) => p.text),
    projects,
    jobs,
    skills,
    cvFile,
    posts,
    contact: content.contact.map((link) => ({ ...link, label: read(link.label) })).filter((link) => link.label),
    labels,
    sections,
  }
}
