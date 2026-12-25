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
    url: 'https://eyalhl.com/football-luck-table/',
    colors: { background: '#1d4ed8', foreground: '#ffffff' },
    icon: 'M24 24c-4-13-19-6-10 0-9 6 6 13 10 0 4 13 19 6 10 0 9-6-6-13-10 0M24 26c0 8 2 12 6 16',
  },
  {
    id: 'ramen-radar',
    name: 'Ramen Radar',
    blurb: 'Every ramen place my friends and I try around Tel Aviv, scored bowl by bowl, on a map.',
    url: 'https://ramen.eyalhl.com/',
    colors: { background: '#24308f', foreground: '#ffc02e' },
    icon: 'M6 24h36c0 10-6 16-12 18H18C12 40 6 34 6 24zM11 24c2-6 6-6 8 0M19 24c2-6 6-6 8 0M34 22L44 6M30 22L38 5',
  },
  {
    id: 'trip-expenses',
    name: 'Trip Expenses',
    blurb: 'Tracks who paid for what on a trip, in any currency, and works out who owes whom. Invite-only.',
    url: 'https://expenses.eyalhl.com/',
    colors: { background: '#ffc800', foreground: '#173a35' },
    icon: 'M24 4v5M24 19v5M24 34v10M10 9h24l6 5-6 5H10zM38 24H14l-6 5 6 5h24z',
  },
  {
    id: 'scooter-or-car',
    name: 'Scooter or Car?',
    blurb: 'A daily guessing game: how long would a scooter, a car or a bus take on a real route in Israel? In Hebrew and English.',
    url: 'https://scooter.eyalhl.com/',
    colors: { background: '#d3124f', foreground: '#ffffff' },
    icon: 'M12 34a4 4 0 1 0 .01 0M38 34a4 4 0 1 0 .01 0M16 38h14c0-5 3-7 6-8L31 8h-7',
  },
  {
    id: 'red-light-rng',
    name: 'Red Light RNG',
    blurb: 'A phone app that treats my commute like a speedrun, and shows how long I lose at red lights.',
    colors: { background: '#111111', foreground: '#ff5147' },
    story: {
      text: [
        'I ride the same way to work on an electric scooter, over and over, so I built an app that treats it like a speedrun. Every trip is an attempt, and my fastest one is the time to beat.',
        'RNG is what gamers call luck. Some days I’m on record pace and a traffic light decides otherwise, and I wanted to see exactly how much that costs me.',
        'It’s an Android app made with React Native. There’s no account and no server, so everywhere I’ve been stays on my phone. It keeps every trip in full, so old trips get new stats as the app learns new tricks.',
      ],
      pictures: [
        {
          image: '/projects/red-light-rng/start.webp',
          width: 824,
          height: 1784,
          title: 'Press start, then forget it',
          caption: 'The phone stays in my pocket. The app notices when I leave home and when I get to work, so fumbling with the phone doesn’t count.',
        },
        {
          image: '/projects/red-light-rng/trip.webp',
          width: 824,
          height: 1784,
          title: 'See where the time went',
          caption: 'Each trip is compared with my best one. On this one, waiting cost 119 seconds and riding slower only 10. Every step up in the chart is a stop.',
        },
        {
          image: '/projects/red-light-rng/lights.webp',
          width: 824,
          height: 1784,
          title: 'Find the worst lights',
          caption: 'After enough trips, it knows which lights stop me most. The worst one here caught 19 trips out of 24.',
        },
      ],
      note: 'The trips in these pictures are made up, on real streets in Barcelona.',
    },
    icon: 'M18 5h12a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM24 10a4 4 0 1 0 .01 0M24 20a4 4 0 1 0 .01 0M24 30a4 4 0 1 0 .01 0',
  },
  {
    id: 'emojinator',
    name: 'Emojinator',
    blurb: 'Turns a word in Hebrew or English into a Slack emoji you can download.',
    url: 'https://eyalhl.com/emojinator/',
    colors: { background: '#141414', foreground: '#ffb020' },
    icon: 'M12 6h24a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6zM17 18v3M31 18v3M15 29c4 6 14 6 18 0',
  },
  {
    id: 'tipper',
    name: 'Tipper',
    blurb: 'A joke tip screen for your phone. Turn it sideways, then try to press No Tip.',
    url: 'https://eyalhl.com/tipper/',
    colors: { background: '#2f4047', foreground: '#d7e4ea' },
    icon: 'M8 12h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4zM18.5 30.5l11-13M19 17a2 2 0 1 0 .01 0M29 27a2 2 0 1 0 .01 0',
  },
]
