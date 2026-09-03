import React from 'react'
import { more } from '../data/content'
import { useReveal } from '../lib/enhance'

export default function More() {
  const revealRef = useReveal()

  return (
    <section className="section wrap">
      <div className="reveal" ref={revealRef}>
        <h2 className="section__title">Also worth a look</h2>
        <div style={{ marginTop: 36 }}>
          {more.map((row, i) => (
            <div className="more__item stagger" key={row.title} style={{ '--stagger': i }}>
              <div className="more__title">{row.title}</div>
              <div className="more__detail">{row.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
