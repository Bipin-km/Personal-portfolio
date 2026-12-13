import React from 'react'
import Sky from './components/Sky'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Research from './components/Research'
import { Production, Principles } from './components/Production'
import { Experience, Projects, Toolbox } from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Sky />
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip" href="#engineering">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Production />
        <Research />
        <Principles />
        <Experience />
        <Projects />
        <Toolbox />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
