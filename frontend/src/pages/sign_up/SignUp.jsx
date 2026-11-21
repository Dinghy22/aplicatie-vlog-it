import "./SignUp.css"
import InputObraznic from "./input/input.jsx"
import Navbar from "../navbar/bara_sus.jsx"
import nameImage from "../../assets/fullNameIcon.png"
import phoneImage from "../../assets/phone.png"
import mailImage from "../../assets/mail.png"
import lockImage from "../../assets/lock.png"

import { useState } from "react"

export default function SignUpPage(){

    const [remembername, setRememberName] = useState()
    const [rememberPhon, setRememberPhon] = useState()

    return(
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
    )
}

export default function SignInPage(){
    return(
        <div className = "signin-container">
            <div className="inputs-wrapper">
            <p>Bine ai venit, influencer IT!</p>
            </div>
            <div className="inputs-wrapper">
            <InputObraznic text={'E-mail'} image={mailImage} setThing={setRememberPhon}/>
            <InputObraznic text={'Password'} image={lockImage} setThing={setRememberPhon}/>
        </div>
        <div className="button-wrapper">
            <button
           
            >
                Log In
            </button>
        </div>
    </div>

            

        
    )
}