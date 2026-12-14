import { lazy } from 'react'

/** Every style, in switcher order. Each loads its code and fonts only when it's picked. */
export const themes = {
  neobrutalism: { name: 'Neobrutalism', component: lazy(() => import('./neobrutalism')) },
  'minimal-serif': { name: 'Minimal Serif', component: lazy(() => import('./minimal-serif')) },
  'hand-drawn': { name: 'Hand Drawn', component: lazy(() => import('./hand-drawn')) },
  blueprint: { name: 'Blueprint', component: lazy(() => import('./blueprint')) },
}

export type ThemeId = keyof typeof themes
