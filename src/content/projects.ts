import type { Project } from './types'

/** In the order they appear on the site. */
export const projects: Project[] = [
  {
    id: 'football-explorer',
    name: 'Football Explorer',
    blurb: 'Five games about who played where, and with whom. Built on every squad, season by season.',
    url: 'https://football.eyalhl.com/',
    colors: { background: '#0f5132', foreground: '#ffffff' },
    icon: 'M6 6h36v36H6zM18 6v36M30 6v36M6 18h36M6 30h36M24 20.5a2 2 0 1 0 .01 0M20 28c0-5 8-5 8 0',
  },
  {
    id: 'football-luck-table',
    name: 'Football Luck Table',
    blurb: 'Shows which teams had an easy run, by the form their opponents were in on the day.',
    url: 'https://eyal-hl.github.io/football-luck-table/',
    colors: { background: '#1d4ed8', foreground: '#ffffff' },
    icon: 'M24 24c-4-13-19-6-10 0-9 6 6 13 10 0 4 13 19 6 10 0 9-6-6-13-10 0M24 26c0 8 2 12 6 16',
  },
  {
    id: 'ramen-radar',
    name: 'Ramen Radar',
    blurb: 'A personal guide to ramen in Givatayim and Tel Aviv, with notes on every bowl.',
    url: 'https://eyal-hl.github.io/ramen-radar/',
    colors: { background: '#f7ead0', foreground: '#8f1d14' },
    icon: 'M6 24h36c0 10-6 16-12 18H18C12 40 6 34 6 24zM11 24c2-6 6-6 8 0M19 24c2-6 6-6 8 0M34 22L44 6M30 22L38 5',
  },
  {
    id: 'emojinator',
    name: 'Emojinator',
    blurb: 'Turns a word in Hebrew or English into a Slack emoji you can download.',
    url: 'https://eyal-hl.github.io/emojinator/',
    colors: { background: '#141414', foreground: '#ffb020' },
    icon: 'M12 6h24a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6zM17 18v3M31 18v3M15 29c4 6 14 6 18 0',
  },
  {
    id: 'palhelper',
    name: 'PalHelper',
    blurb: 'A Palworld companion: find materials, plan breeding and design your base.',
    url: 'https://eyal-hl.github.io/palHelper/',
    colors: { background: '#26204d', foreground: '#d6ccff' },
    icon: 'M24 5c9 0 15 14 15 23a15 15 0 0 1-30 0C9 19 15 5 24 5zM10 26l6-4 6 5 6-5 6 5 4-3',
  },
  {
    id: 'minesweeper-solver',
    name: 'Minesweeper Solver',
    blurb: 'Give it a screenshot of your board and it shows how likely each square is to be a mine.',
    url: 'https://eyal-hl.github.io/minesweeper-solver/',
    colors: { background: '#123a4a', foreground: '#9ff0e0' },
    icon: 'M6 6h36v36H6zM16 35h16M23 35V12l12 6.5L23 25',
  },
]
