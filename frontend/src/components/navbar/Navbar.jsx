import "./Navbar.css"
import vlotITLogo from "../../assets/logo.png"
import vlogCuvant from "../../assets/vlog_cuvant.png"
import { Link } from "react-router"

export default function Navbar() {
    return (
        <div className="navbar-container">
            <div className="navbar-left">
                <img src={vlogCuvant} />
                <img src={vlotITLogo} />
            </div>
            <div className="navbar-right">
                <button>Search</button>
                <Link to="/login" className="navbar-link">Login</Link>
                <Link to="/" className="navbar-link">Register</Link>
            </div>
        </div>
    )
}
