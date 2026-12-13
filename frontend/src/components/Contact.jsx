import React, { useState } from 'react'
import { profile, contact } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { useReveal } from '../lib/enhance'
import { Star } from './Section'

export default function Contact() {
  const ref = useReveal()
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

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`

  return (
    <section id="contact" className="section wrap">
      <div className="contact reveal" ref={ref}>
        <Star className="contact__star contact__star--a" size={28} />
        <Star className="contact__star contact__star--b" size={16} />
        <p className="section__label">
          <span className="section__n">§ 07</span>
          <span className="section__rule" aria-hidden="true" />
          <span>Contact</span>
        </p>
        <h2 className="contact__title">{contact.headline}</h2>
        <p className="contact__body">{contact.body}</p>

        <div className="contact__email">
          <a href={mailto}>{profile.email}</a>
          <button className="copybtn" onClick={copy} type="button" aria-live="polite">
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="contact__links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> {profile.githubHandle}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon /> {profile.linkedinHandle}
          </a>
        </div>
      </div>
    </section>
  )
}
