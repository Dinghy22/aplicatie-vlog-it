import "./SignIn.css"
import Navbar from "../../components/navbar/Navbar.jsx"
import InputObraznic from "../../components/input/input.jsx"
import lockImage from "../../assets/lock.png"
import mailImage from "../../assets/mail.png"
import telefonTrepied from "../../assets/telefon.png"
import testoasa from "../../assets/kilian.png"
import fantome from "../../assets/fantome.png"
import { useState } from "react"
import { useNavigate } from "react-router"
export default function SignInPage({user, onLogin, onLogout}){
    async function  handleSubmit(e) {
    try{
    // Prevent the browser from reloading the page
    e.preventDefault();
    
        const response = await fetch("http://localhost:6969/auth/login",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                parola: password
            }),
            credentials: "include"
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
        if(await onLogin()){
            navigate("/home", {replace: true});
        }
        else{
            setMessage("Sesiunea nu a putut fi confirmata");
            setmessageType("error");
        }
    }
   catch(error){
         setMessage("Nu am putut comunica cu serverul. Încearcă din nou.");
         setmessageType("error");


   }
}
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState('');
    const [messageType, setmessageType] = useState('');
    const navigate = useNavigate();

    return(
        <div className = "signin-page">
            <Navbar user={user} onLogout={onLogout} />
            <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
            <img className="decor decor-testoasa" src = {testoasa}/>
            <img className="decor decor-fantome" src = {fantome}/>
            <form className = "signin-container" method="post" onSubmit={handleSubmit}>
                <div className="title-wrapper">
                <p>Bine ai venit, influencer IT!</p>
                </div>
                <div className="inputs-wrapper">
                <InputObraznic value ={email} type="email" text={'E-mail'} image={mailImage} setThing={setEmail}/>
                <InputObraznic value ={password} type="password" text={'Password'} image={lockImage} setThing={setPassword}/>
            </div>
             <p className = {"form-message "+ messageType}>{message}</p>
            <div className="button-wrapper">
                <button type="submit">
                    Log In
                </button>
            </div>
        </form>
    </div>
    

            

        
    )

}
