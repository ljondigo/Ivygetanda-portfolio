import { Route, Routes } from 'react'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Projects from './components/Projects'
import Researches from './components/Researches'
import Footer from './components/Footer'
import FancyCursor from './components/Fancycursor'


function App() {
  

  return (
    <>
     <Home />
     <About />
     <Projects />
     <Researches />
     <Contact />
     <Footer />
     < FancyCursor />

    </>
  )
}

export default App
