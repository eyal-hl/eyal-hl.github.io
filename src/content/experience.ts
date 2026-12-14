import { blank, type Job } from './types'

/** Newest first. */
export const jobs: Job[] = [
  { years: blank('Years'), role: blank('Job title'), place: blank('Company'), summary: blank('What you did there, in one or two lines') },
  { years: blank('Years'), role: blank('Job title'), place: blank('Company'), summary: blank('What you did there, in one or two lines') },
  { years: blank('Years'), role: blank('Degree or course'), place: blank('School'), summary: blank('What you studied') },
]

/** What the projects on this site are built with. */
export const skills = ['TypeScript', 'React', 'Python', 'C#', 'SQLite', 'Cloudflare Workers', 'Google Cloud Run']

/** Put the file in `public/` and write its address here, e.g. '/cv.pdf'. The download button appears once it's set. */
export const cvFile: string | null = null
