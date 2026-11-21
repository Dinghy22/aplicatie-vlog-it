import "./navbar.css"
import vlotITLogo from "../../../assets/logo.png"
import vlogCuvant from "../../../assets/vlog_cuvant.png"


export default function Navbar(){

    return (
        <div className="navbar-container">
            <div className ="navbar-left">
                <img src={vlogCuvant}></img>
                <img src={vlotITLogo}></img>
            </div>
            <div className = "navbar-right">
                <button> Search</button>
                <button> Login</button>
                <button> Register</button>
            </div>

        </div>
    )
}