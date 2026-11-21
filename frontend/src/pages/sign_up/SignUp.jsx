import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import Navbar from "../../components/navbar/Navbar.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"
import telefonTrepied from "../../assets/telefon.png"
import testoasa from "../../assets/kilian.png"
import fantome from "../../assets/fantome.png"

import { useState } from "react"


export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()

    return(
    <div className = "register-page">
        <Navbar />
        <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
        <img className="decor decor-testoasa" src = {testoasa}/>
        <img className="decor decor-fantome" src = {fantome}/>
        <div className="signup-container">
            <div className="title-wrapper">
                <p>Pregatit sa devii influencer IT?</p>
            </div>
            <div className="inputs-wrapper">
                <InputObraznic text={'Full name'} image={nameImage} setThing={setRememberName}/>
                <InputObraznic text={'Telephone'} image={phoneImage} setThing={setRememberPhon}/>
                <InputObraznic text={'E-mail'} image={mailImage} setThing={setRememberPhon}/>
                <InputObraznic text={'Password'} image={lockImage} setThing={setRememberPhon}/>
                <InputObraznic text={'Confirm password'} image={lockImage} setThing={setRememberPhon}/>
            </div>
            <div className="button-wrapper">
                <button
                onClick={()=>{
                    console.log(remembername, ">>>>", rememberPhon)
                }}
                >
                    Sign Up
                </button>
            </div>
        </div>
    </div>
    )
}


