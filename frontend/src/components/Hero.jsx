import React from 'react'
import { profile, glance } from '../data/content'
import { Star } from './Section'

// Renders *word* in a headline line as the hand-circled emphasis.
function Line({ text }) {
  const parts = text.split(/\*(.+?)\*/)
  return parts.map((p, i) =>
    i % 2 ? (
      <em key={i} className="ink-circle">
        {p}
        <svg className="ink-circle__ring" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 34C6 14 60 5 106 6c48 1 88 9 86 27-2 19-52 24-98 23C46 55 8 50 9 31c1-12 22-20 52-24" />
        </svg>
      </em>
    ) : (
      <React.Fragment key={i}>{p}</React.Fragment>
    )
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <div className="hero__meta">
        <span className="pulse" aria-hidden="true" />
        <span>{profile.availability}</span>
        <span className="hero__dot" aria-hidden="true">·</span>
        <span>{profile.location}</span>
      </div>

      <h1 className="hero__name">
        <span className="hero__title">{profile.title}</span> {profile.name}
      </h1>

      <p className="hero__headline">
        {profile.headline.map((line, i) => (
          <span key={i} className="hero__line" style={{ '--i': i }}>
            <Line text={line} />
          </span>
        ))}
      </p>

      <div className="hero__body">
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--ink" href="#engineering">
            See the work <span aria-hidden="true">↓</span>
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>
      </div>

      <ul className="roles" aria-label="Roles I am open to">
        {profile.roles.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <dl className="glance">
        {glance.map((g, i) => (
          <div className="glance__item" key={g.label} style={{ '--i': i }}>
            <dt className="glance__label">
              <Star size={9} /> {g.label}
            </dt>
            <dd className="glance__value">{g.value}</dd>
            <dd className="glance__note">{g.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
