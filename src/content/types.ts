/** A fact only you know. While it's blank, `npm run dev` shows the hint in [brackets] and the published site leaves it out. */
export interface Blank {
  blank: string
}
export const blank = (hint: string): Blank => ({ blank: hint })

export type Fact = string | Blank

export interface Project {
  id: string
  name: string
  blurb: string
  /** Left out when there's nothing to open, like a phone app. The project then links to its story, if it has one. */
  url?: string
  /** A page of its own on this site. */
  story?: Story
  /** The project's own colours, so it looks like itself in every style. */
  colors: { background: string; foreground: string }
  /** Line drawing: an SVG path on a 48 x 48 grid. */
  icon: string
  /** Keeps it here but off the site. */
  onHold?: boolean
}

export interface Story {
  text: string[]
  pictures: { image: string; width: number; height: number; title: string; caption: string }[]
  /** Small print under the pictures. */
  note?: string
}

/** A sentence made of plain text and links to projects. A link says the project's name unless it has its own text. */
export type Sentence = (string | { project: string; text?: string })[]

export interface Job {
  years: Fact
  role: Fact
  place: Fact
  summary: Fact
}

export interface Post {
  id: string
  title: string
  summary: string
  /** Drafts show in `npm run dev` and never on the published site. */
  draft: boolean
}

export interface ContactLink {
  id: string
  label: Fact
  /** Left out when there's nowhere to link to yet. */
  url?: string
}
