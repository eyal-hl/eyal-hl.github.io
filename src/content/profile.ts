import { blank, type ContactLink, type Fact, type Sentence } from './types'

export const profile = {
  name: 'Eyal Hermoni Lahat',
  firstName: 'Eyal',
  handle: 'eyalhl',
  domain: 'eyalhl.com',
}

export const intro = 'I build small web apps about the things I like: football, games and good ramen.'

export const introSentence: Sentence = [
  'I’m Eyal. I make ',
  { project: 'football-explorer', text: 'football games' },
  ', a ',
  { project: 'ramen-radar', text: 'guide to ramen' },
  ', a ',
  { project: 'emojinator', text: 'machine for emoji' },
  ' and a way to ',
  { project: 'minesweeper-solver', text: 'stop losing at Minesweeper' },
  '.',
]

/** Shown under the emoji maker on the styles that have one. */
export const emojiCredit: Sentence = ['That’s ', { project: 'emojinator' }, ', one of my projects.']

export const about: { id: string; text: Fact }[] = [
  { id: 'bio', text: blank('Two or three sentences about you: what you do, where you are and what you’re into') },
  {
    id: 'why',
    text: 'Most of what I make starts with a question I can’t stop thinking about, like which team really had the easy fixtures.',
  },
]

export const contact: ContactLink[] = [
  // For a real address: { id: 'email', label: 'name@example.com', url: 'mailto:name@example.com' }
  { id: 'email', label: blank('Your email') },
  { id: 'github', label: 'github.com/eyal-hl', url: 'https://github.com/eyal-hl' },
  { id: 'linkedin', label: blank('Your LinkedIn') },
]
