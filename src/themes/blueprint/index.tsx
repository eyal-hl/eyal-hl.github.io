import '@fontsource/barlow/400.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/600.css'
import type { Project } from '../../content/types'
import { contactPart, Icon, MaybeLink, ProjectCard, ProjectStory, Tabs, type ThemeProps } from '../shared'
import css from './style.module.css'

export default function Blueprint({ site, section, project }: ThemeProps) {
  const { labels } = site
  return (
    <div className={css.page}>
      <div className={css.frame}>
        <header className={css.header}>
          <span className={css.logo}>{site.profile.handle}</span>
          <Tabs site={site} section={section} className={css.tabs} />
        </header>

        {section === 'about' && (
          <main className={css.section}>
            <div className={css.hero}>
              <div className={css.heroText}>
                <h1 className={css.name}>{site.profile.name}</h1>
                <p className={css.lead}>{site.intro}</p>
                <div className={css.actions}>
                  <a className={`${css.button} ${css.filled}`} href="#projects">{labels.seeProjects}</a>
                  <a className={css.button} href="#contact">{labels.contactHeading}</a>
                </div>
              </div>
              <Stack projects={site.projects} description={labels.stackDescription} />
            </div>
            <div className={css.about}>
              <h2>{labels.aboutHeading}</h2>
              {site.about.map((p) => <p key={p.id}>{p.text}</p>)}
            </div>
          </main>
        )}

        {section === 'projects' && project && (
          <main className={css.section}>
            <ProjectStory site={site} project={project} title={css.title} subtitle={css.storyTitle} />
          </main>
        )}

        {section === 'projects' && !project && (
          <main className={css.section}>
            <h1 className={css.title}>{labels.sections.projects}</h1>
            <div className={css.cells}>
              {site.projects.map((p) => (
                <ProjectCard key={p.id} project={p} className={css.cell}>
                  <span className={css.drawing}><Icon project={p} size={120} strokeWidth={0.9} /></span>
                  <strong>{p.name}</strong>
                  <span>{p.blurb}</span>
                </ProjectCard>
              ))}
            </div>
          </main>
        )}

        {section === 'experience' && (
          <main className={css.section}>
            <div className={css.titleRow}>
              <h1 className={css.title}>{labels.sections.experience}</h1>
              {site.cvFile && <a className={`${css.button} ${css.filled}`} href={site.cvFile}>{labels.downloadCv}</a>}
            </div>
            <div className={css.jobs}>
              {site.jobs.map((job) => (
                <div key={job.id} className={css.job}>
                  <span>{job.years}</span>
                  <div>
                    <h2>{job.title}</h2>
                    <p>{job.summary}</p>
                  </div>
                </div>
              ))}
              <div className={css.job}>
                <span>{labels.skills}</span>
                <p>{site.skills.join(', ')}</p>
              </div>
            </div>
          </main>
        )}

        {section === 'blog' && (
          <main className={css.section}>
            <h1 className={css.title}>{labels.sections.blog}</h1>
            {site.posts.map((post) => (
              <article key={post.id} className={css.post}>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </article>
            ))}
          </main>
        )}

        {section === 'contact' && (
          <main className={css.section}>
            <h1 className={css.name}>{labels.contactHeading}</h1>
            <p className={css.lead}>{labels.contactText}</p>
            <div className={`${css.cells} ${css.links}`}>
              {site.contact.map((link) => <div key={link.id} className={css.cell}><MaybeLink part={contactPart(link)} /></div>)}
            </div>
          </main>
        )}

        {/* The title block every drawing sheet has. */}
        <footer className={css.footer}>
          <div>{labels.drawnBy}<strong>{site.profile.name}</strong></div>
          <div>{labels.sheet}<strong>{labels.sections[section]}</strong></div>
          <div>{labels.source}<strong>{site.profile.domain}</strong></div>
        </footer>
      </div>
    </div>
  )
}

/** The projects as sheets pulled apart, seen from above at an angle. */
function Stack({ projects, description }: { projects: Project[]; description: string }) {
  const [centre, halfWidth, halfHeight, gap, top] = [190, 170, 70, 62, 84]
  const [left, right] = [centre - halfWidth, centre + halfWidth]
  const height = top + (projects.length - 1) * gap + halfHeight + 16
  const sheets = projects.map((project, i) => ({ project, y: top + i * gap }))
  return (
    <svg className={css.stack} role="group" aria-label={description} viewBox={`0 0 640 ${height}`}>
      <path className={css.axis} d={`M${centre} 4V${height}`} />
      {/* Lowest first, so each sheet covers the one under it. */}
      {sheets.reverse().map(({ project, y }) => {
        const sheet = (
          <>
            <polygon points={`${centre},${y - halfHeight} ${right},${y} ${centre},${y + halfHeight} ${left},${y}`} />
            <path d={`M${left} ${y}v7L${centre} ${y + halfHeight + 7}L${right} ${y + 7}v-7M${centre} ${y + halfHeight}v7`} />
            <path transform={`matrix(1.9 .782 -1.9 .782 ${centre} ${y - 37.5})`} vectorEffect="non-scaling-stroke" d={project.icon} />
            <path className={css.leader} d={`M${right - 14} ${y}H414`} />
            <circle cx={right - 14} cy={y} r="3.5" />
            <text x="424" y={y + 8}>{project.name}</text>
          </>
        )
        return project.url ? <a key={project.id} href={project.url}>{sheet}</a> : <g key={project.id}>{sheet}</g>
      })}
    </svg>
  )
}
