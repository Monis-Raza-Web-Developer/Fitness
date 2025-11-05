import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeroSection from './components/HeroSection'
import WhyFitness from './components/WhyFitness'

import MissionVision from './components/MissionVision'
import AboutUsSection from './components/AboutSection'
import TestimonialsSection from './components/TestinomialsSection'
import Footer from './components/Footer'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <HeroSection/>
     <WhyFitness/>
     
     <MissionVision/>
     <AboutUsSection/>
    
     <TestimonialsSection/>
     <Footer/>
   
    
    </>
  )
}

export default App
