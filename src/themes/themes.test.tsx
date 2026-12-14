import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import * as content from '../content'
import type { Project } from '../content/types'
import { buildSite, type SectionId, type Site } from '../site/site'
import { themes } from '.'
import type { ThemeProps } from './shared'

const modules = import.meta.glob<{ default: ComponentType<ThemeProps> }>('./*/index.tsx', { eager: true })
const styles = Object.entries(modules).map(([path, module]) => ({ id: path.split('/')[1], Theme: module.default }))
const sectionIds = Object.keys(content.labels.sections) as SectionId[]

/** A site with every fact filled in and something in every tab. */
const full: Site = { ...buildSite(true), cvFile: '/cv.pdf' }

const decode = (html: string) =>
  html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

it('tests every style in the switcher', () => {
  expect(styles.map((s) => s.id).sort()).toEqual(Object.keys(themes).sort())
})

describe.each(styles)('$id', ({ Theme }) => {
  const draw = (site: Site, section: SectionId, project?: Project) =>
    decode(renderToStaticMarkup(<Theme site={site} section={section} project={project} />))

  it('has no words or links of its own', () => {
    // Swap every word and address for a marker. Anything else that shows up was written into the style.
    const keep = new Set(['id', 'icon', 'background', 'foreground'])
    const mask = (value: unknown, key = ''): unknown => {
      if (typeof value === 'string') return keep.has(key) ? value : key === 'url' || key === 'image' || key === 'cvFile' ? '/from-content' : '~'
      if (Array.isArray(value)) return value.map((v) => mask(v, key))
      if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mask(v, k)]))
      return value
    }
    const masked = mask(full) as Site
    const pages = [...sectionIds.map((section) => ({ section, project: undefined })), ...masked.projects.filter((p) => p.story).map((project) => ({ section: 'projects' as const, project }))]
    for (const { section, project } of pages) {
      const html = draw(masked, section, project)
      const attributes = [...html.matchAll(/\s(?:aria-label|alt|title|placeholder)="([^"]*)"/g)].map((m) => m[1])
      const words = html.replace(/<[^>]*>/g, ' ') + attributes.join(' ')
      expect(words.match(/\p{L}+/gu) ?? [], section).toEqual([])
      const links = [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1])
      expect(links.filter((l) => l !== '/from-content' && !sectionIds.some((id) => l === `#${id}`)), section).toEqual([])
    }
  })

  it('shows all the content', () => {
    const expected: Record<SectionId, string[]> = {
      about: [full.profile.name, ...full.about.map((p) => p.text)],
      projects: full.projects.flatMap((p) => [p.name, p.blurb, p.url ?? p.name]),
      experience: ['/cv.pdf', ...full.skills, ...full.jobs.flatMap((j) => [j.years, j.title, j.summary])],
      blog: full.posts.flatMap((p) => [p.title, p.summary]),
      contact: [content.labels.contactText, ...full.contact.flatMap((c) => [c.label, c.url ?? c.label])],
    }
    for (const section of sectionIds) {
      const html = draw(full, section)
      for (const text of expected[section]) expect(html, section).toContain(text)
      for (const tab of full.sections) expect(html, section).toContain(`href="#${tab.id}"`)
    }
  })

  it('shows the whole story of a project', () => {
    for (const project of full.projects.filter((p) => p.story)) {
      const html = draw(full, 'projects', project)
      const { text, pictures, note } = project.story!
      for (const t of [project.name, ...text, ...pictures.flatMap((p) => [p.image, p.title, p.caption]), note ?? '']) expect(html).toContain(t)
    }
  })

  it('shows no blanks or drafts on the published site', () => {
    const published = buildSite(false)
    for (const { id } of published.sections) {
      const html = draw(published, id)
      expect(html).not.toMatch(/\[[^\]]+\]/)
      for (const post of content.posts.filter((p) => p.draft)) expect(html).not.toContain(post.title)
    }
  })
})
