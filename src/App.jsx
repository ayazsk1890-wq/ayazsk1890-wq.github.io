import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/app.css'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Marquee />
        <div className="page-sheets">
          <About />
          <Skills />
          <Projects />
          <Services />
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  )
}
