import React from 'react'
import Header from './components/heade/Header'
import {Routes , Route } from 'react-router-dom'
import Home from './page/Home'
import Contant from './page/Contant'

const App = () => {
  return (
    <div>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/contact" element={<Contant/>}/>
        

        

      </Routes>

    </div>
  )
}

export default App