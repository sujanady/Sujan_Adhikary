import { useState } from 'react'
import Navbar from './components/Navbar'
import Body from './components/Body'
import Projects from './components/Projects'
import About from './About'

function App() {

  return (
    <>
      < Navbar /> {/*the main navigation bar of the website*/}
      <Body />    {/*the first section of the website which is the landing page of the website*/}
      <About />  {/* My introduction */}
      <Projects /> {/* Projects */}

    </>
  )
}

export default App
