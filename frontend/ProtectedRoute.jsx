import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute({
  user,
  authLoading,
  authError,
}) {
  // 1. Dacă authLoading este true, returnezi mesajul de încărcare.
    if (authLoading){
        return (<p> Se incarca....</p>)
    }
  // 2. Dacă există authError, returnezi mesajul de eroare.
    if (authError){
        return (<p> {authError} </p>)
    }
  // 3. Dacă nu există user, returnezi Navigate către /login.
    if (!user){
        return (
            <Navigate to="/login"></Navigate>
        )
    }
  // 4. Dacă există user, returnezi Outlet.
    if(user){
        return(
            <Outlet />
        )
    }
  return null; // Provizoriu, până implementezi verificările.
}