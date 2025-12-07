import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [authUser,setAuthUser] = useState(null);
    const [loading,setLoading] = useState(true);

    // check token when app loads 

    useEffect (() => {
        const token = localStorage.getItem("token");
        if(token) {
            setAuthUser({token}); 
        }
        setLoading(false)
    }, []);

    const login = (token) => {
        localStorage.setItem("token" , token);
        setAuthUser({token})
    }

    const logout = () => {
        localStorage.removeItem("token");
        setAuthUser(null);
    };

    return (
        <AuthContext.Provider value={{authUser,loading,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
};

export const useAuth = () => useContext(AuthContext)