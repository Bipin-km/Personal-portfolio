import React from 'react'
import { useReveal } from '../lib/enhance'

// Shared section frame: numbered label, serif title, optional lede.
export default function Section({ id, n, label, title, lede, children, className = '' }) {
  const ref = useReveal()
  return (
    <section id={id} className={`section wrap ${className}`}>
      <div className="reveal" ref={ref}>
        <header className="section__head">
          <p className="section__label">
            <span className="section__n">§ {n}</span>
            <span className="section__rule" aria-hidden="true" />
            <span>{label}</span>
          </p>
          <h2 className="section__title">{title}</h2>
          {lede && <p className="section__lede">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export function Star({ className = '', size = 12 }) {
  return (
    <svg className={`star ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C13 7.5 16.5 11 24 12 16.5 13 13 16.5 12 24 11 16.5 7.5 13 0 12 7.5 11 11 7.5 12 0Z" />
    </svg>
  )
}
