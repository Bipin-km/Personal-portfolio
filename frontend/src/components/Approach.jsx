import React from 'react'
import { approach } from '../data/content'
import { useReveal } from '../lib/enhance'

export default function Approach() {
  const revealRef = useReveal()

  return (
    <section id="approach" className="section wrap">
      <div className="reveal" ref={revealRef}>
        <h2 className="section__title">What I want to work on</h2>
        <div className="approach__grid" style={{ marginTop: 40 }}>
          <div className="prose">
            {approach.paragraphs.map((para, i) => (
              <p key={i} className="stagger" style={{ '--stagger': i }}>{para}</p>
            ))}
          </div>

          <div className="timeline">
            {approach.timeline.map((row, i) => (
              <div className="timeline__item stagger" key={i} style={{ '--stagger': i }}>
                <div className="timeline__when">{row.when}</div>
                <div>
                  <div className="timeline__what">{row.what}</div>
                  <div className="timeline__where">{row.where}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
