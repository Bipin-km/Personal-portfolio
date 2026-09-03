import React from 'react'
import { profile } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { useActiveSection } from '../lib/enhance'

const LINKS = [
  ['Work', 'work'],
  ['Approach', 'approach'],
  ['Stack', 'stack'],
  ['Contact', 'contact'],
]
const IDS = LINKS.map(([, id]) => id)

export default function Nav() {
  const active = useActiveSection(IDS)

  return (
    <nav className="nav">
      <div className="nav__inner">
        <a className="nav__mark" href="#top" aria-label="Home">BKM</a>

        <div className="nav__links">
          {LINKS.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : undefined}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav__right">
          <a className="nav__icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a className="nav__icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
        </div>
      </div>
    </nav>
  )
}
