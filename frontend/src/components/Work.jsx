import React from 'react'
import { featured } from '../data/content'

function Project({ p }) {
  return (
    <article className="project">
      <div className="project__head">
        <h3 className="project__title">{p.title}</h3>
        <span
          className={
            'project__kind' + (p.kind === 'Production' ? ' project__kind--production' : '')
          }
        >
          {p.kind}
        </span>
      </div>

      <p className="project__summary">{p.summary}</p>

      <div className="readout">
        {p.readout.map(([k, v]) => (
          <div className="readout__row" key={k}>
            <span className="readout__k">{k}</span>
            <span className="readout__v">{v}</span>
          </div>
        ))}
      </div>

      <div className="tags">
        {p.stack.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>

      <div className="project__foot">
        <span className="project__note">{p.note}</span>
        {p.link && (
          <a className="project__link" href={p.link} target="_blank" rel="noreferrer">
            {p.linkLabel}
          </a>
        )}
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="section wrap">
      <div className="reveal">
        <p className="section__label">Selected work</p>
        <h2 className="section__title">Research projects and one production platform.</h2>
        <div className="work__grid" style={{ marginTop: 44 }}>
          {featured.map((p) => (
            <Project key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
