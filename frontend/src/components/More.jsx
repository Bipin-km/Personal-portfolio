import React from 'react'
import { more } from '../data/content'

export default function More() {
  return (
    <section className="section wrap">
      <div className="reveal">
        <h2 className="section__title">Also worth a look</h2>
        <div style={{ marginTop: 36 }}>
          {more.map((row) => (
            <div className="more__item" key={row.title}>
              <div className="more__title">{row.title}</div>
              <div className="more__detail">{row.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
