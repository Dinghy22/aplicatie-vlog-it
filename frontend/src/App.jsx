import { useState } from 'react'
import './App.css'
import {Routes,Route} from "react-router"
import SignUpPage from './pages/sign_up/SignUp.jsx'
import  SignInPage  from './pages/sign_in/SignIn.jsx'
import HomePage from './pages/landing/Landing.jsx'

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<SignInPage />} />
      <Route path="/register" element={<SignUpPage />} />
      
</Routes>
  )

  
  
}

export default App
