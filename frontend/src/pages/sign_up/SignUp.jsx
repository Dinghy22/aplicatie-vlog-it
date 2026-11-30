import "./SignUp.css"
import InputObraznic from "../../components/input/input.jsx"
import Navbar from "../../components/navbar/Navbar.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import telefonTrepied from "../../assets/telefon.png"
import testoasa from "../../assets/kilian.png"
import fantome from "../../assets/fantome.png"

import { useState } from "react"


export default function SignUpPage({user, onLogout}){

    async function  handleSubmit(e) {
    try{
    // Prevent the browser from reloading the page
    e.preventDefault();
    if(rememberPassword.toString() === remenberConfirmPassword.toString()){
        const response = await fetch("http://localhost:6969/auth/register",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: remembername,
                phone: rememberPhone,
                email: rememberEmail,
                parola: rememberPassword,
            },
            
        )
        })
        const responseText = await response.text();
        console.log(responseText)
        if (!response.ok) {
            setMessage(responseText);
            setmessageType("error");
            return;
        }
        setMessage(responseText);
        setmessageType("success");
    }
    else {
        setMessage("Parola și confirmarea parolei nu coincid!")
        setmessageType("error");
        return;
    }
   }
   catch(error){
         setMessage("Nu am putut comunica cu serverul. Încearcă din nou.");
         setmessageType("error");
   }


    }
    
    const [remembername, setRememberName] = useState('')
    const [rememberPhone, setRememberPhone] = useState('')
    const [rememberEmail, setRememberEmail] = useState('')
    const [rememberPassword, setRememberPassword] = useState('')
    const [remenberConfirmPassword, setRememberConfirmPassword] = useState('')
    const [message, setMessage] = useState('');
    const [messageType, setmessageType] = useState('');
    return(
    <div className = "register-page">
        <Navbar user={user}onLogout={onLogout}/>
        <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
        <img className="decor decor-testoasa" src = {testoasa}/>
        <img className="decor decor-fantome" src = {fantome}/>
        <form className="signup-container" method="post" onSubmit={handleSubmit}>
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer IT?</p>
            </div>
            <div className="inputs-wrapper">
            

                <InputObraznic value= {remembername} type="text" text={'Full name'} image={nameImage} setThing={setRememberName}/>
                <InputObraznic value={rememberPhone} type= "tel" text={'Telephone'} image={phoneImage} setThing={setRememberPhone}/>
                <InputObraznic value={rememberEmail} type = "email" text={'E-mail'} image={mailImage} setThing={setRememberEmail}/>
                <InputObraznic value= {rememberPassword} type="password" text={'Password'} image={lockImage} setThing={setRememberPassword}/>
                <InputObraznic value={remenberConfirmPassword} type="password" text={'Confirm password'} image={lockImage} setThing={setRememberConfirmPassword}/>
            </div>
             <p className = {"form-message "+ messageType}>{message}</p>
            <div className="button-wrapper">
                <button
                type="submit"
                >
                    Sign Up
                </button>
                
                
            </div>
           
            
        </form>
    </div>
    
    )
}


