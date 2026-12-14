import { themes, type ThemeId } from '../themes'
import css from './StyleBar.module.css'

export function StyleBar({ label, current, onPick }: { label: string; current: ThemeId; onPick: (id: ThemeId) => void }) {
  return (
    <div className={css.bar} role="group" aria-label={label}>
      <span className={css.label}>{label}</span>
      {(Object.keys(themes) as ThemeId[]).map((id) => (
        <button key={id} type="button" aria-pressed={id === current} onClick={() => onPick(id)}>
          {themes[id].name}
        </button>
      ))}
    </div>
  )
}
