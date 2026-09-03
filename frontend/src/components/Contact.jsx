import React, { useState } from 'react'
import { profile, contact } from '../data/content'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const mailto =
    `mailto:${profile.email}` +
    `?subject=${encodeURIComponent('Role for an ML / full-stack engineer')}`

  return (
    <section id="contact" className="section wrap">
      <div className="reveal">
        <div className="contact__grid">
          <div>
            <h2 className="section__title">{contact.headline}</h2>
            <p className="contact__body">{contact.body}</p>

            <div className="contact__email">
              {profile.email}
              <button className="copybtn" onClick={copy} type="button">
                {copied ? 'copied' : 'copy'}
              </button>
            </div>

            <div>
              <a className="btn btn--primary" href={mailto}>Email me</a>
            </div>
          </div>

          <div className="linklist">
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.githubHandle}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
