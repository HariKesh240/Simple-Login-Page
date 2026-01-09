import React from 'react'
import { createContext, useState } from "react";

export const AuthContext = createContext()


const AuthProvider = ({children}) => {

  
    const [user,setUser] = useState(null);

    const login = (name)=>
    {
        setUser({uname : name,})
    }
    const logout = ()=>
    {
        setUser(null);
        
    }

  return (
    <AuthContext.Provider value={{user, login, logout}}>{children}</AuthContext.Provider>
  )
}

export default AuthProvider