import React, { useEffect, useState } from 'react'
import { profile } from '../data/content'
import { useActiveSection } from '../lib/enhance'

const LINKS = [
  ['Engineering', 'engineering'],
  ['Research', 'research'],
  ['Experience', 'experience'],
  ['Toolbox', 'toolbox'],
  ['Contact', 'contact'],
]
const IDS = LINKS.map(([, id]) => id)

export default function Nav() {
  const active = useActiveSection(IDS)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={'nav' + (scrolled ? ' is-scrolled' : '')} aria-label="Main">
      <div className="nav__inner wrap">
        <a className="nav__mark" href="#top" aria-label="Back to top">
          <span className="nav__mono">{profile.short}</span>
        </a>
        <div className="nav__links">
          {LINKS.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : undefined}>
              {label}
            </a>
          ))}
        </div>
        <a className="btn btn--small" href={`mailto:${profile.email}`}>Email</a>
      </div>
    </nav>
  )
}
