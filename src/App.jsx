import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Dastafka from './pages/dastafka/Dastafka'
import Zakaz from './pages/zakaz/Zakaz'
import Menu from './pages/menu/Menu'
import './App.css'
import Savat from './components/Savat'

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dastafka' element={<Dastafka />} />
        <Route path='/zakaz' element={<Zakaz />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/savat' element={<Savat />} />
      </Routes>
    </div>
  )
}

export default App