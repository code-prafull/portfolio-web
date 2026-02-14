import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Section/Home'
import About from './Pages/About';
import Marquee from './Pages/Marquee'
import Project from './Pages/Projects'
import Service from './Pages/Service'
import Connect from './Pages/Connect'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Marquee />
      <Project />
      <Service />
      <Connect />
      {/* <Marquee />
      <Project />
      <Service />
      <Footer /> */}
    </>
  )
}

export default App
