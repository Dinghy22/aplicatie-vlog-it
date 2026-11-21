import { useState } from 'react'
import './App.css'
import {Routes,Route} from "react-router"
import SignUpPage from './pages/sign_up/SignUp.jsx'
import  SignInPage  from './pages/sign_in/SignIn.jsx'


function App() {

  return (
    <Routes>
      <Route path="/" element={<SignUpPage />} />
      <Route path="/login" element={<SignInPage />} />
</Routes>
  )

  
  
}

export default App
