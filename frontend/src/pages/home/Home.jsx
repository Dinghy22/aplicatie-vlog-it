import "./Home.css"
import Navbar from "../../components/navbar/Navbar"
import telefonTrepied from "../../assets/telefon.png"
import testoasa from "../../assets/kilian.png"
import fantome from "../../assets/fantome.png"
import grup from "../../assets/grup.png"

export default function HomePage({user, onLogout}){
    return(
        <div className="home-page">
            <Navbar user={user} onLogout={onLogout}/>
            <section className="home-top">
                <img className="decor decor-telefon" src = {telefonTrepied} alt=""/>
                <img className="decor decor-testoasa" src = {testoasa}/>
                <img className="decor decor-fantome" src = {fantome}/>
            </section>
            <div className="greeting-container">
                <p>Ai intrat in cont! Hatz cu vlog!</p>
            </div>
            <section className="home-bottom">
             
                <img className="decor decor-grup" src= {grup} alt=""/>
            </section>
        </div>
    )
}