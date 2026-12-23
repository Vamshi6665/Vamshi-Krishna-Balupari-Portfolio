import Nav from './Nav'
import Ink from './Ink'
import Hero from './Hero'
import Summary from './Summary'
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
        <Summary />
        <Work />
        <Experience />
        <Research />
        <About />
        <Contact />
      </main>
      <Ink />
    </>
  )
}
