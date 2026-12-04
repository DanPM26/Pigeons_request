import React from 'react'
import Navigation from './components/Navigation'
import { Routes, Route } from 'react-router-dom'
import Ask from './components/pages/Ask'
import Activities from './components/pages/Activities'
import BadFinish from './components/pages/BadFinish'
import Aceptado from './components/pages/Aceptado'
import Resumen from './components/pages/Resumen'

function App() {
  return (
    
        <Routes>
            <Route path="/" element={<Navigation />} />
            <Route path="/ask" element={<Ask/>} />
            <Route path="/aceptado" element={<Aceptado />}/>
            <Route path="/rechazo" element={<BadFinish/>} />
            <Route path="/actividades" element={<Activities/>} />
             <Route path="/resumen" element={<Resumen/>} />
        </Routes>
  )
}

export default App