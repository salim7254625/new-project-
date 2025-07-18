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

function App() {
  return (
    <>
      <Header />
      <Nabbar />
      <Banner />
      <Bannarcounty/>
      <Imgsection/>
    </>
  )
}

export default App
