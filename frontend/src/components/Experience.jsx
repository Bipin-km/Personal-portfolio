import React from 'react'
import { experience, credentials, more, toolbox } from '../data/content'
import Section, { Star } from './Section'

export function Experience() {
  return (
    <Section
      id="experience"
      n="04"
      label="Experience & education"
      title={<>Where the work <em>happened</em>.</>}
    >
      <div className="exp">
        <ol className="timeline">
          {experience.map((e) => (
            <li className="timeline__item" key={e.what}>
              <span className="timeline__mark" aria-hidden="true"><Star size={14} /></span>
              <p className="timeline__when">{e.when}</p>
              <h3 className="timeline__what">{e.what}</h3>
              <p className="timeline__where">{e.where}</p>
              <ul>
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <aside className="creds" aria-label="Credentials">
          {credentials.map(([k, v]) => (
            <div className="cred" key={k}>
              <p className="cred__k">{k}</p>
              <p className="cred__v">{v}</p>
            </div>
          ))}
        </aside>
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      n="05"
      label="Hackathons & side projects"
      title={<>Smaller builds, <em>quick</em> experiments.</>}
    >
      <div className="cards">
        {more.map((m) => (
          <article className="card" key={m.title}>
            <p className="card__tag">{m.tag}</p>
            <h3 className="card__title">{m.title}</h3>
            <p className="card__body">{m.detail}</p>
            {m.link && (
              <a className="link-arrow" href={m.link} target="_blank" rel="noreferrer">
                {m.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Toolbox() {
  return (
    <Section id="toolbox" n="06" label="Toolbox" title={<>What I reach <em>for</em>.</>}>
      <div className="toolbox">
        {toolbox.map((g) => (
          <div className="toolbox__group" key={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
