import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

const ProtectedRoute = ({children}) => {
    const {authUser,loading} = useAuth();

    if(loading) return <div>Loading...</div>

    return authUser ? children : <Navigate to={"/login"}/>
} ;

export default ProtectedRoute