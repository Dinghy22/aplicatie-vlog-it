import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import Navbar from './pages/navbar/bara_sus.jsx'
import telefonTrepied from "./assets/telefon.png"
import testoasa from "./assets/kilian.png"
import fantome from "./assets/fantome.png"

function App() {

  return (
    <div className='container'>
      <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
      <img className="decor decor-testoasa" src = {testoasa}/>
      <img className="decor decor-fantome" src = {fantome}/>

      <SignUpPage />
      <Navbar />
    </div>
  )
}

export default App
