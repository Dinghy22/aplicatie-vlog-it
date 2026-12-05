import "./Navbar.css"
import vlotITLogo from "../../assets/logo.png"
import vlogCuvant from "../../assets/vlog_cuvant.png"
import { Link , NavLink} from "react-router"
import { useNavigate } from "react-router"
import { useState } from "react"
export default function Navbar({user, onLogout}) {
    const navigate = useNavigate();
    
    const handleLogoutClick = async () => {

        const success = await onLogout();
        if (success){
            navigate("/", {replace:true});
        }
        else{
            alert("Delogarea a esuat. Incearca din nou");
        }
    };

    return (
        <div className="navbar-container">
            <div className="navbar-left">
                
                <Link to="/" className="navbar-link"> <img src={vlogCuvant}  /> <img src={vlotITLogo} /></Link>
                
            </div>
            <div className="navbar-right">
                <NavLink
                    to="/search"
                    className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "active" : "navbar-link"
                    }
                >Search</NavLink>
                {user ? (
                    <>
                       <NavLink 
                    to="/profile" 
                    className={({ isActive, isPending }) =>
                        isPending ? "pending" : isActive ? "active" : "navbar-link"
                    }
                >  Profile 
                </NavLink>
                
                 <button onClick={handleLogoutClick}>Log out</button>
                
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
