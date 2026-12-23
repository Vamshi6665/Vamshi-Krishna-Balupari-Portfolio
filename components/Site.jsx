import Nav from './Nav'
import Ink from './Ink'
import Hero from './Hero'
import Work from './Work'
import Research from './Research'
import Experience from './Experience'
import About from './About'
import Contact from './Contact'

export default function Site() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Work />
        <Research />
        <Experience />
        <About />
        <Contact />
      </main>
      <Ink />
    </>
  )
}
