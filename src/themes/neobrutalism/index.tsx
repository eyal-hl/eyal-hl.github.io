import '@fontsource-variable/archivo/wdth.css'
import { useState } from 'react'
import { contactPart, Icon, MaybeLink, ownColors, ProjectCard, ProjectStory, SentenceText, Tabs, type ThemeProps } from '../shared'
import css from './style.module.css'

export default function Neobrutalism({ site, section, project }: ThemeProps) {
  const { labels } = site
  return (
    <div className={css.page}>
      <header className={css.header}>
        <span className={css.logo}>{site.profile.handle}</span>
        <Tabs site={site} section={section} className={css.tabs} />
      </header>

      {section === 'about' && (
        <main>
          <div className={css.hero}>
            <div className={css.heroInner}>
              <div className={css.heroText}>
                <h1 className={css.name}>{site.profile.name}</h1>
                <p className={css.lead}>{site.intro}</p>
                <div className={css.actions}>
                  <a className={`${css.button} ${css.blue}`} href="#projects">{labels.seeProjects}</a>
                  <a className={css.button} href="#contact">{labels.contactHeading}</a>
                </div>
              </div>
              <EmojiMaker site={site} />
            </div>
          </div>
          <div className={css.about}>
            <h2 className={css.aboutTitle}>{labels.aboutHeading}</h2>
            {site.about.map((p) => <p key={p.id}>{p.text}</p>)}
          </div>
        </main>
      )}

      {section === 'projects' && project && (
        <main className={css.section}>
          <ProjectStory site={site} project={project} title={css.title} subtitle={css.subtitle} />
        </main>
      )}

      {section === 'projects' && !project && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.projects}</h1>
          <div className={css.projects}>
            {site.projects.map((p) => (
              <ProjectCard key={p.id} project={p} className={css.project}>
                <span className={css.art} style={ownColors(p)}><Icon project={p} size={112} strokeWidth={2.5} /></span>
                <span className={css.projectText}>
                  <strong className={css.subtitle}>{p.name}</strong>
                  <span>{p.blurb}</span>
                </span>
              </ProjectCard>
            ))}
          </div>
        </main>
      )}

      {section === 'experience' && (
        <main className={css.section}>
          <div className={css.titleRow}>
            <h1 className={css.title}>{labels.sections.experience}</h1>
            {site.cvFile && <a className={`${css.button} ${css.blue}`} href={site.cvFile}>{labels.downloadCv}</a>}
          </div>
          {site.jobs.map((job) => (
            <div key={job.id} className={css.job}>
              <span className={css.years}>{job.years}</span>
              <div>
                <h2 className={css.subtitle}>{job.title}</h2>
                <p>{job.summary}</p>
              </div>
            </div>
          ))}
          <div className={css.skills}>
            <h2 className={css.subtitle}>{labels.skills}</h2>
            <ul>{site.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        </main>
      )}

      {section === 'blog' && (
        <main className={css.section}>
          <h1 className={css.title}>{labels.sections.blog}</h1>
          <div className={css.posts}>
            {site.posts.map((post) => (
              <article key={post.id} className={css.post}>
                <h2 className={css.postTitle}>{post.title}</h2>
                <p>{post.summary}</p>
              </article>
            ))}
          </div>
        </main>
      )}

      {section === 'contact' && (
        <main className={css.contact}>
          <h1 className={css.name}>{labels.contactHeading}</h1>
          <p className={css.lead}>{labels.contactText}</p>
          <div className={css.actions}>
            {site.contact.map((link) => <MaybeLink key={link.id} className={css.button} part={contactPart(link)} />)}
          </div>
        </main>
      )}

      <footer className={css.footer}>
        <span>{site.profile.name}</span>
        <span>{site.profile.domain}</span>
      </footer>
    </div>
  )
}

function EmojiMaker({ site }: Pick<ThemeProps, 'site'>) {
  const starter = site.profile.firstName.toLowerCase()
  const [word, setWord] = useState(starter)
  const shown = word.trim() || starter
  // Shorter words are drawn bigger, so every word fills the square.
  const size = Math.max(40, Math.min(150, 440 / Math.max(3, [...shown].length)))
  return (
    <div className={css.maker}>
      <div className={css.emoji}><span dir="auto" style={{ fontSize: size }}>{shown}</span></div>
      <label htmlFor="emoji-word">{site.labels.emojiPrompt}</label>
      <input id="emoji-word" dir="auto" maxLength={12} autoComplete="off" value={word} onChange={(e) => setWord(e.target.value)} />
      <p><SentenceText parts={site.emojiCredit} /></p>
    </div>
  )
}
