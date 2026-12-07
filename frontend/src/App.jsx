import { useState, useEffect, useCallback } from 'react'
import './App.css'
import {Routes,Route} from "react-router"
import SignUpPage from './pages/sign_up/SignUp.jsx'
import  SignInPage  from './pages/sign_in/SignIn.jsx'
import LandingPage from './pages/landing/Landing.jsx'
import HomePage from './pages/home/Home.jsx'
import ProtectedRoute from '../ProtectedRoute.jsx'
import ProfilePage from './pages/profile/Profile.jsx'
import SearchPage from './pages/search/Search.jsx'
import Footer from './components/footer/Footer.jsx'

function App() {
  const [user,setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');

  const CheckSession = useCallback( async () =>{
     setAuthLoading(true);
    setAuthError('');
    try{
    const response = await fetch("/api/users/me", {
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
  async function hadleLogout(){
    try{
    const response = await fetch("/api/auth/logout",{
      method: "POST",
      credentials: "include",
    }

  )
  if (response.status === 500){
    return false;
  }
  if (response.status === 200 &&response.ok){
    setUser(null);
    return true;
  }
  if (!response.ok){
    return false;

  }
}
catch(error){
  
  return false;
}
  }



   
  useEffect(() => {
    CheckSession();
  }, [CheckSession]);


  return (
    <div className="app-layout">
      <div className="app-page">
    <Routes>
      <Route path="/" element={<LandingPage user={user} onLogout = {hadleLogout} />} />
      <Route path="/login" element={<SignInPage user={user} onLogin={CheckSession} onLogout = {hadleLogout}/>} />
      <Route path="/register" element={<SignUpPage user={user} onLogout = {hadleLogout} />} />
      <Route path="/search" element={<SearchPage user={user} onLogout={hadleLogout} />} />
      <Route element= {<ProtectedRoute user={user} authLoading={authLoading} authError={authError}/>} >
         <Route path="/home" element={<HomePage user={user} onLogout = {hadleLogout} />} />
         <Route path="/profile" element={<ProfilePage user={user} onLogout={hadleLogout} />} />
         </Route>
         
      
      
</Routes>
      </div>
      <Footer />
    </div>
  )

  
  

}

export default App
