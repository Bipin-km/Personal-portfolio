import React from 'react'
import { stack } from '../data/content'

export default function Stack() {
  return (
    <section id="stack" className="section wrap">
      <div className="reveal">
        <p className="section__label">Stack</p>
        <h2 className="section__title">What I build with</h2>
        <div className="stack__grid" style={{ marginTop: 44 }}>
          {stack.map((col) => (
            <div className="stack__col" key={col.group}>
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
