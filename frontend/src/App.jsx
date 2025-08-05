/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React from 'react'
import { useState } from 'react';
import FacialExpression from './components/FacialExpreesion'
import Moodsong from './components/MoodSong'
const App = () => {
   const [Songs, setSongs] = useState([
      
    ]);
  return (
    <div>
        <h2>Face Expression Detector</h2>
      <FacialExpression/>
      <Moodsong Songs={songs} />
    </div>
  )
}

export default App
