import { blank, type ContactLink, type Fact, type Sentence } from './types'

export const profile = {
  name: 'Eyal Hermoni Lahat',
  firstName: 'Eyal',
  handle: 'eyalhl',
  domain: 'eyalhl.com',
}

export const intro = 'I build small web apps about the things I like, mostly football.'

export const introSentence: Sentence = [
  'I’m Eyal. I make ',
  { project: 'football-explorer', text: 'football games' },
  ', a ',
  { project: 'football-luck-table', text: 'table of lucky teams' },
  ' and a ',
  { project: 'emojinator', text: 'machine for emoji' },
  '.',
]

/** Shown under the emoji maker on the styles that have one. */
export const emojiCredit: Sentence = ['That’s ', { project: 'emojinator' }, ', one of my projects.']

export const about: { id: string; text: Fact }[] = [
  {
    id: 'bio',
    text: 'I’m a senior full stack engineer at Connecteam, based in Tel Aviv. Before that I spent five years in Ofek 324, a software unit in the Israeli Air Force, where I started in infrastructure and ended up leading a team.',
  },
  {
    id: 'why',
    text: 'Most of what I make starts with a question I can’t stop thinking about, like which team really had the easy fixtures.',
  },
]

export const contact: ContactLink[] = [
  // For a real address: { id: 'email', label: 'name@example.com', url: 'mailto:name@example.com' }
  { id: 'email', label: blank('Your email') },
  { id: 'github', label: 'github.com/eyal-hl', url: 'https://github.com/eyal-hl' },
  { id: 'linkedin', label: 'linkedin.com/in/eyal-hermoni-lahat', url: 'https://www.linkedin.com/in/eyal-hermoni-lahat/' },
]
