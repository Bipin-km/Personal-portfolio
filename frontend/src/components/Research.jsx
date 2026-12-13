import React from 'react'
import { research } from '../data/content'
import Section, { Star } from './Section'

function Bars({ fig }) {
  const max = Math.max(...fig.rows.map(([, v]) => v))
  return (
    <figure className="bars">
      <figcaption className="bars__cap">{fig.caption}</figcaption>
      {fig.rows.map(([label, v], i) => (
        <div className={'bars__row' + (i === fig.highlight ? ' is-hi' : '')} key={label}>
          <span className="bars__label">{label}</span>
          <span className="bars__track">
            <span className="bars__fill" style={{ '--w': `${(v / max) * 100}%`, '--i': i }} />
          </span>
          <span className="bars__val">
            {v.toFixed(fig.digits)}
            {fig.unit}
          </span>
        </div>
      ))}
    </figure>
  )
}

function Study({ r, open }) {
  return (
    <article className="study" id={`study-${r.id}`}>
      <div className="study__index" aria-hidden="true">{r.index}</div>

      <header className="study__head">
        <div className="study__badges">
          <span className={`pill pill--${r.statusTone}`}>{r.status}</span>
          <span className="pill pill--plain">{r.role}</span>
        </div>
        <h3 className="study__title">{r.title}</h3>
        <p className="study__subtitle">{r.subtitle}</p>
      </header>

      <div className="study__grid">
        <div className="study__main">
          <p className="study__question">
            <span className="kicker">The question</span>
            {r.question}
          </p>

          <details className="study__more" open={open}>
            <summary>
              <span className="summary__open">Read the full case study</span>
              <span className="summary__close">Collapse</span>
              <span className="summary__icon" aria-hidden="true">+</span>
            </summary>
            <div className="study__detail">
              <div>
                <p className="kicker">What we did</p>
                <ul className="starlist">
                  {r.did.map((d) => (
                    <li key={d}><Star size={10} />{d}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="kicker">What we found</p>
                <ol className="findings">
                  {r.found.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ol>
              </div>
              <p className="study__origin">
                <span className="kicker">Origin</span>
                {r.origin}
              </p>
              <p className="study__authors">{r.authors}</p>
            </div>
          </details>
        </div>

        <aside className="study__side">
          <dl className="readout">
            {r.readout.map(([k, v]) => (
              <div className="readout__row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Bars fig={r.figure} />
        </aside>
      </div>

      <footer className="study__foot">
        <div className="tags">
          {r.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
        <div className="study__links">
          {r.links.map(([label, href]) => (
            <a key={href} className="link-arrow" href={href} target="_blank" rel="noreferrer">
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </footer>
    </article>
  )
}

export default function Research() {
  return (
    <Section
      id="research"
      n="02"
      label="Research"
      title={<>Three papers on <em>efficient</em> and <em>honest</em> deep learning.</>}
      lede="Each began as a college project and grew into a paper. Open a study for the question, the method and what we found."
    >
      <div className="studies">
        {research.map((r, i) => (
          <Study key={r.id} r={r} open={i === 0} />
        ))}
      </div>
    </Section>
  )
}
