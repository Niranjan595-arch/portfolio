import React from 'react'
import Nav from './compoenets/Nav'
import Container from './compoenets/Container'
import About from './compoenets/About'
import Footer from './Footer'
import Contact from './compoenets/Contact'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'


function App() {
  return (
    <div>
      <Nav/>
      <Container/>
      <About/>
      <Contact/>

    </div>
  )
}

export default App
