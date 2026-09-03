import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Approach from './components/Approach'
import Stack from './components/Stack'
import More from './components/More'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Approach />
        <Stack />
        <More />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
