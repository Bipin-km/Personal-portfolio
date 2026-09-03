import React from 'react'
import { profile } from '../data/content'
import { useTilt } from '../lib/enhance'

export default function Hero() {
  const cardRef = useTilt(5)

  return (
    <section id="top" className="hero wrap">
      <div className="hero__fx" aria-hidden="true">
        <div className="hero__glow" />
      </div>

      <div className="hero__grid">
        <div>
          <p className="hero__kicker">{profile.role}</p>
          <h1 className="hero__title">{profile.headline}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">View selected work</a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          </div>
        </div>

        <div className="card idcard" ref={cardRef}>
          <div className="idcard__row">
            <span className="idcard__k">name</span>
            <span className="idcard__v">{profile.name}</span>
          </div>
          <div className="idcard__row">
            <span className="idcard__k">based</span>
            <span className="idcard__v">{profile.location}</span>
          </div>
          <div className="idcard__row">
            <span className="idcard__k">status</span>
            <span className="idcard__v">{profile.availability}</span>
          </div>
          <div className="idcard__row">
            <span className="idcard__k">degree</span>
            <span className="idcard__v">{profile.degree}</span>
          </div>
          <div className="idcard__row">
            <span className="idcard__k">links</span>
            <span className="idcard__v idcard__links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
