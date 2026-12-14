import type { Post } from './types'

/** Newest first. These three are only ideas. */
export const posts: Post[] = [
  {
    id: 'lucky-teams',
    title: 'How I worked out which teams are lucky',
    summary: 'The idea behind the Football Luck Table, and why league position is the wrong thing to measure.',
    draft: true,
  },
  {
    id: 'minesweeper-screenshots',
    title: 'Reading a Minesweeper board from a screenshot',
    summary: 'Going from a picture of some squares to the odds of losing a leg.',
    draft: true,
  },
  {
    id: 'hebrew-emoji',
    title: 'Fitting a Hebrew word into a tiny emoji',
    summary: 'Right-to-left text, very small squares and a lot of trial and error.',
    draft: true,
  },
]
