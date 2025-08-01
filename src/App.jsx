import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './compunents/Header'
import Nabbar from './compunents/Nabbar'
import Container from './compunents/Container'
import Banner from './compunents/Banner'
import Bannarcounty from './compunents/Bannarcounty'
import Imgsection from './compunents/Imgsection'
import Company from './compunents/Company'
import BioSool from './compunents/BioSool'
import Loremimg from './Loremimg'
import Contain from './compunents/Contain'
import Footer from './Footer'
import SliderScoll from './SliderScoll'

function App() {
  return (
    <>
      <Header />
      <Nabbar />
    <SliderScoll/>
      <Banner />
      <Bannarcounty/>
      <Imgsection/>
      <Company/>
      <BioSool/>
      <Loremimg/>
      <Contain/>
      <Footer/>
    </>
  )
}

export default App
