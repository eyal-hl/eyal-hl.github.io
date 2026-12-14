import '@fontsource-variable/figtree/wght.css'
import '@fontsource-variable/newsreader/opsz.css'
import { contactPart, Icon, MaybeLink, ownColors, ProjectCard, ProjectStory, SentenceText, Tabs, type ThemeProps } from '../shared'
import css from './style.module.css'

export default function MinimalSerif({ site, section, project }: ThemeProps) {
  const { labels } = site
  return (
    <div className={css.page}>
      <header className={css.header}>
        <span className={css.logo}>{site.profile.name}</span>
        <Tabs site={site} section={section} className={css.tabs} />
      </header>

      {section === 'about' && (
        <main className={css.opening}>
          <h1 className={css.statement}><SentenceText parts={site.introSentence} /></h1>
          <div className={css.about}>
            {site.about.map((p) => <p key={p.id}>{p.text}</p>)}
            <p>
              <a href="#projects">{labels.seeProjects}</a>
              <br />
              <a href="#contact">{labels.contactHeading}</a>
            </p>
          </div>
        </main>
      )}

      {section === 'projects' && project && (
        <main className={css.section}>
          <ProjectStory site={site} project={project} title={css.title} subtitle={css.role} />
        </main>
      )}

      {section === 'projects' && !project && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.projects}</h1>
          {site.projects.map((p) => (
            <ProjectCard key={p.id} project={p} className={css.project}>
              <span className={css.art} style={ownColors(p)}><Icon project={p} size={40} strokeWidth={2} /></span>
              <span className={css.projectName}>{p.name}</span>
              <span className={css.quiet}>{p.blurb}</span>
            </ProjectCard>
          ))}
        </main>
      )}

      {section === 'experience' && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.experience}</h1>
          {site.cvFile && <p className={css.cv}><a href={site.cvFile}>{labels.downloadCv}</a></p>}
          {site.jobs.map((job) => (
            <div key={job.id} className={css.job}>
              <span className={css.quiet}>{job.years}</span>
              <div>
                <h2 className={css.role}>{job.title}</h2>
                <p className={css.quiet}>{job.summary}</p>
              </div>
            </div>
          ))}
          <div className={css.job}>
            <span className={css.quiet}>{labels.skills}</span>
            <p className={css.skills}>{site.skills.join(', ')}</p>
          </div>
        </main>
      )}

      {section === 'blog' && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.blog}</h1>
          {site.posts.map((post) => (
            <article key={post.id} className={css.post}>
              <h2>{post.title}</h2>
              <p className={css.quiet}>{post.summary}</p>
            </article>
          ))}
        </main>
      )}

      {section === 'contact' && (
        <main className={css.opening}>
          <h1 className={css.statement}>{labels.contactText}</h1>
          <div className={css.links}>
            {site.contact.map((link) => <div key={link.id}><MaybeLink part={contactPart(link)} /></div>)}
          </div>
        </main>
      )}

      <footer className={css.footer}>{site.profile.domain}</footer>
    </div>
  )
}
