import { useState, useEffect, useCallback } from 'react'
import './App.css'
import {Routes,Route} from "react-router"
import SignUpPage from './pages/sign_up/SignUp.jsx'
import  SignInPage  from './pages/sign_in/SignIn.jsx'
import LandingPage from './pages/landing/Landing.jsx'
import HomePage from './pages/home/Home.jsx'
import ProtectedRoute from '../ProtectedRoute.jsx'


function App() {
  const [user,setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const CheckSession = useCallback( async () =>{
     setAuthLoading(true);
    setAuthError('');
    try{
    const response = await fetch("http://localhost:6969/users/me", {
      method: "GET",
      credentials: "include",
  })
  
  if (response.status === 200 && response.ok){
    setUser(await response.json());
    setAuthLoading(false);
    return true;
  }
  else if (response.status === 401){
    setUser(null)
    return false;
  }
  else {
    setUser(null);
    setAuthError("Serverul nu a putut verifica sesiunea. Încearcă din nou.");
    return false;
  }
  }
  catch(error){
      if(error){
        setAuthError("Nu am putut verifica sesiunea. Încearcă din nou.");
        return false;
      }
    }
    finally{
    setAuthLoading(false);
  }
},[])



   
  useEffect(() => {
    CheckSession();
  }, [CheckSession]);


  return (
    <Routes>
      <Route path="/" element={<LandingPage user={user} />} />
      <Route path="/login" element={<SignInPage user={user} onLogin={CheckSession}/>} />
      <Route path="/register" element={<SignUpPage user={user} />} />
      <Route element= {<ProtectedRoute user={user} authLoading={authLoading} authError={authError}/>} >
         <Route path="/home" element={<HomePage user={user} />} />
        </Route>
      
      
</Routes>
  )

  
  

}

export default App
