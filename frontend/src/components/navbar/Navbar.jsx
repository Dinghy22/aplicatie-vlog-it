import "./Navbar.css"
import vlotITLogo from "../../assets/logo.png"
import vlogCuvant from "../../assets/vlog_cuvant.png"
import { Link , NavLink} from "react-router"

export default function Navbar({user}) {
    return (
        <div className="navbar-container">
            <div className="navbar-left">
                
                <Link to="/" className="navbar-link"> <img src={vlogCuvant}  /> <img src={vlotITLogo} /></Link>
                
            </div>
            <div className="navbar-right">
                <button>Search</button>
                {user ? (
                    <>
                       <NavLink 
                    to="/profile" 
                    className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "active" : "navbar-link"
                    }
                >  Profile 
                </NavLink>
                
                 <button>Log out</button>
                
                    </>
                )
                :
                <>
                <NavLink 
                    to="/login" 
                    className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "active" : "navbar-link"
                    }
                >  Login 
                </NavLink>
                
                
                <NavLink 
                to="/register" 
                 className={({ isActive, isPending }) =>
                     isPending ? "pending" : isActive ? "active" : "navbar-link"
  }
                > Register 
                </NavLink>                
                </>
                     
                    
                
                
                
                }
              
                    
            </div>
        </div>
    )
}
