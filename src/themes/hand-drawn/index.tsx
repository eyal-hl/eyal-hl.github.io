import '@fontsource/caveat-brush/400.css'
import '@fontsource-variable/nunito/wght.css'
import { contactPart, Icon, MaybeLink, ownColors, ProjectCard, ProjectStory, Tabs, type ThemeProps } from '../shared'
import css from './style.module.css'

export default function HandDrawn({ site, section, project }: ThemeProps) {
  const { labels } = site
  return (
    <div className={css.page}>
      <header className={css.header}>
        <span className={css.logo}>{site.profile.handle}</span>
        <Tabs site={site} section={section} className={css.tabs} />
      </header>

      {section === 'about' && (
        <main className={css.section}>
          <div className={css.hero}>
            <div className={css.heroText}>
              <h1 className={css.name}>{labels.greeting} {site.profile.name}</h1>
              <svg className={css.underline} aria-hidden="true" viewBox="0 0 400 22" fill="none" stroke="#f2545b" strokeWidth="6" strokeLinecap="round">
                <path d="M5 13C70 4 120 18 190 10s130-4 204 3" />
              </svg>
              <p className={css.lead}>{site.intro}</p>
              <div className={css.actions}>
                <a className={`${css.button} ${css.yellow}`} href="#projects">{labels.seeProjects}</a>
                <a className={css.button} href="#contact">{labels.contactHeading}</a>
              </div>
            </div>
            <div className={`${css.paper} ${css.doodles}`}>
              {site.projects.map((p) => (
                <ProjectCard key={p.id} project={p} className={css.doodle}>
                  <span><Icon project={p} size={92} strokeWidth={2} /></span>
                  {p.name}
                </ProjectCard>
              ))}
            </div>
          </div>
          <div className={css.about}>
            <h2>{labels.aboutHeading}</h2>
            {site.about.map((p) => <p key={p.id}>{p.text}</p>)}
          </div>
        </main>
      )}

      {section === 'projects' && project && (
        <main className={css.section}>
          <div className={css.paper}>
            <ProjectStory site={site} project={project} title={css.title} subtitle={css.storyTitle} />
          </div>
        </main>
      )}

      {section === 'projects' && !project && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.projects}</h1>
          <div className={css.cards}>
            {site.projects.map((p) => (
              <ProjectCard key={p.id} project={p} className={`${css.card} ${css.project}`}>
                <span className={css.art} style={ownColors(p)}><Icon project={p} size={104} strokeWidth={2.2} /></span>
                <strong>{p.name}</strong>
                <span>{p.blurb}</span>
              </ProjectCard>
            ))}
          </div>
        </main>
      )}

      {section === 'experience' && (
        <main className={css.section}>
          <div className={css.paper}>
            <div className={css.titleRow}>
              <h1 className={css.title}>{labels.sections.experience}</h1>
              {site.cvFile && <a className={`${css.button} ${css.yellow}`} href={site.cvFile}>{labels.downloadCv}</a>}
            </div>
            {site.jobs.map((job) => (
              <div key={job.id} className={css.job}>
                <span className={css.years}>{job.years}</span>
                <div>
                  <h2>{job.title}</h2>
                  <p>{job.summary}</p>
                </div>
              </div>
            ))}
            <div className={css.job}>
              <span className={css.years}>{labels.skills}</span>
              <p>{site.skills.join(', ')}</p>
            </div>
          </div>
        </main>
      )}

      {section === 'blog' && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.blog}</h1>
          <div className={css.cards}>
            {site.posts.map((post) => (
              <article key={post.id} className={`${css.card} ${css.post}`}>
                <h2>{post.title}</h2>
                <p>{post.summary}</p>
              </article>
            ))}
          </div>
        </main>
      )}

      {section === 'contact' && (
        <main className={css.section}>
          <div className={`${css.paper} ${css.letter}`}>
            <h1 className={css.title}>{labels.contactHeading}</h1>
            <p className={css.lead}>{labels.contactText}</p>
            <div className={css.links}>
              {site.contact.map((link) => <div key={link.id}><MaybeLink part={contactPart(link)} /></div>)}
            </div>
          </div>
        </main>
      )}

      <footer className={css.footer}>{site.profile.domain}</footer>
    </div>
  )
}
