import React from 'react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer wrap">
      <span>
        {profile.title} {profile.name}
      </span>
      <span>{profile.location}</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  )
}
