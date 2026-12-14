import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './base.css'
import { showStyleSwitcher } from './settings'
import { StyleBar } from './shell/StyleBar'
import { useSection } from './shell/useSection'
import { useStyle } from './shell/useStyle'
import { buildSite } from './site/site'
import { themes } from './themes'

const site = buildSite(import.meta.env.DEV)

function App() {
  const [style, pickStyle] = useStyle()
  const { section, project } = useSection(site)
  const Theme = themes[style].component
  return (
    <>
      {showStyleSwitcher && <StyleBar label={site.labels.style} current={style} onPick={pickStyle} />}
      <Suspense>
        <Theme site={site} section={section} project={project} />
      </Suspense>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
