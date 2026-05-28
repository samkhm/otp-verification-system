import { useState } from "react"
import Login from "./login/Login"
import Register from "./reg/Register"

export default function LogReg(){
    const [mode, setMode] = useState<'register' | 'login'>('register')
    return(
       <>
        { mode === 'register' ? (
            <Register switchToLogin={ () =>setMode('login')} />
        ) : (
             <Login switchToRegister={ () => setMode('register')} />
         )}
       </>
    )
}