import React from 'react'
import { stack } from '../data/content'
import { useReveal, useSpotlight } from '../lib/enhance'

export default function Stack() {
  const revealRef = useReveal()
  const gridRef = useSpotlight()

  return (
    <section id="stack" className="section wrap">
      <div className="reveal" ref={revealRef}>
        <p className="section__label">Stack</p>
        <h2 className="section__title">What I build with</h2>
        <div className="stack__grid" ref={gridRef} style={{ marginTop: 44 }}>
          {stack.map((col, i) => (
            <div className="stack__col stagger" key={col.group} style={{ '--stagger': i }}>
              <div className="stack__group">{col.group}</div>
              <ul className="stack__list">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
