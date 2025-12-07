import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Root = () => {
    const {authUser} = useAuth()

    return authUser ? <Navigate to={"/dashboard"}/> : <Navigate to={'/login'}/>
}

export default Root