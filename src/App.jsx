import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <Home />
      </div>
    </BrowserRouter>
  )
}

export default App