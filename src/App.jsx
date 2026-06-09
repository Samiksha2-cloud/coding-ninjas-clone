import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CoursesSection from './components/CoursesSection'
import StatsBanner from './components/StatsBanner'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <Home />
        <CoursesSection/>
        <StatsBanner/>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App