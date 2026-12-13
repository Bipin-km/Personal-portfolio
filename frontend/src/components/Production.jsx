import React from 'react'
import { production, principles } from '../data/content'
import Section from './Section'

export function Production() {
  const p = production
  return (
    <Section
      id="engineering"
      n="01"
      label="Engineering"
      title={<>Production software, <em>live</em>, built end to end.</>}
      lede={p.context}
    >
      <div className="prod">
        <div className="prod__intro">
          <h3 className="prod__title">
            {p.title}
            <a className="link-arrow" href={p.url} target="_blank" rel="noreferrer">
              {p.urlLabel} <span aria-hidden="true">↗</span>
            </a>
          </h3>
          <p>{p.summary}</p>
        </div>

        <ol className="flow" aria-label="Request path">
          {p.flow.map((step, i) => (
            <li key={step} className="flow__step" style={{ '--i': i }}>
              <span className="flow__n">{String(i + 1).padStart(2, '0')}</span>
              {step}
            </li>
          ))}
        </ol>

        <dl className="prod__pieces">
          {p.pieces.map(([k, v]) => (
            <div key={k} className="prod__piece">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="practice">
        <p className="kicker">How the code is built</p>
        <div className="practice__grid">
          {p.practice.map(([k, v], i) => (
            <article className="practice__item" key={k}>
              <span className="practice__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{k}</h3>
              <p>{v}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Principles() {
  return (
    <Section
      id="principles"
      n="03"
      label="How I work"
      title={<>Four habits, from the lab <em>and</em> from production.</>}
    >
      <div className="principles">
        {principles.map((x) => (
          <article className="principle" key={x.n}>
            <span className="principle__n">{x.n}</span>
            <h3>{x.title}</h3>
            <p>{x.body}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
