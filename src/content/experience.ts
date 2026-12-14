import type { Job } from './types'

/** Newest first. */
export const jobs: Job[] = [
  {
    years: '2026 to now',
    role: 'Senior Full Stack Engineer',
    place: 'Connecteam',
    summary: '',
  },
  {
    years: '2024 to 2025',
    role: 'Senior Software Tech Lead',
    place: 'Ofek 324, Israeli Air Force',
    summary:
      'Led the architecture and development of a large web application. I worked with product and UX to turn ideas into a plan, built the hardest parts myself, and mentored the team.',
  },
  {
    years: '2023 to 2024',
    role: 'Full Stack Developer',
    place: 'Ofek 324, Israeli Air Force',
    summary: 'Built features for a human resources app used across the Air Force, with NestJS, GraphQL, React and MongoDB.',
  },
  {
    years: '2020 to 2023',
    role: 'Cloud Infrastructure Engineer',
    place: 'Ofek 324, Israeli Air Force',
    summary: 'Automated how servers, storage and backups are set up and looked after, with TypeScript and Python.',
  },
  {
    years: '2021 to 2024',
    role: 'B.Sc. in Computer Science',
    place: 'The College of Management Academic Studies',
    summary: '',
  },
  {
    years: '2017 to 2019',
    role: 'Software lead and driver',
    place: 'FIRST Robotics Competition',
    summary: '',
  },
]

export const skills = [
  'TypeScript', 'Python', 'Node.js', 'React', 'NestJS', 'GraphQL', 'FastAPI', 'SQL', 'MongoDB', 'Kubernetes', 'AWS', 'Azure',
]

/** Put the file in `public/` and write its address here, e.g. '/cv.pdf'. The download button appears once it's set. */
export const cvFile: string | null = null
