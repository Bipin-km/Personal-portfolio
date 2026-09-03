import React from 'react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>{profile.name}</span>
        <span>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          {'  /  '}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </span>
        <span>Built with React and Vite. {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
