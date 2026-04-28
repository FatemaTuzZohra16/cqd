import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Partner from './components/Partner/Partner'
import Commercial from './components/Commercial/Commercial'
import Platform from './components/Platform/Platform'
import Model from './components/Model/Model'
import Package from './components/Package/Package'
import Core from './components/Core/Core'
import Need from './components/Need/Need'
import Advantage from './components/Advantage/Advantage'
import Contract from './components/Contract/Contract'
import Footer from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <Partner />
      <Commercial />
      <Platform />
      <Model />
      <Package />
      <Core />
      <Need />
      <Advantage />
      <Contract />
      <Footer />
    </>
  )
}

export default App
