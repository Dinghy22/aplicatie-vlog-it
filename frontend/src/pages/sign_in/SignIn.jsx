import "./SignIn.css"
import Navbar from "../../components/navbar/Navbar.jsx"
import InputObraznic from "../../components/input/input.jsx"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import telefonTrepied from "../../assets/telefon.png"
import testoasa from "../../assets/kilian.png"
import fantome from "../../assets/fantome.png"
import { useState } from "react"
export default function SignInPage(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    return(
        <div className = "signin-page">
            <Navbar />
            <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
            <img className="decor decor-testoasa" src = {testoasa}/>
            <img className="decor decor-fantome" src = {fantome}/>
            <div className = "signin-container">
                <div className="title-wrapper">
                <p>Bine ai venit, influencer IT!</p>
                </div>
                <div className="inputs-wrapper">
                <InputObraznic value ={email} type="email" text={'E-mail'} image={mailImage} setThing={setEmail}/>
                <InputObraznic value ={password} type="password" text={'Password'} image={lockImage} setThing={setPassword}/>
            </div>
            <div className="button-wrapper">
                <button>
                    Log In
                </button>
            </div>
        </div>
    </div>
    

            

        
    )
}
