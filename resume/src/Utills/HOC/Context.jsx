import { createContext, useState } from "react";

export const Context = createContext();
const AuthProvider = ({children})=>{
    var Login = localStorage.getItem("islogin");
    var userinfodata = localStorage.getItem("userinfo");
    const [login,setLogin] = useState(Login?Login:false);
    const [userinfo , setUserinfo] = useState(userinfodata?JSON.parse(userinfodata):null);    
    
    return(
        <Context.Provider value={{login,setLogin,userinfo,setUserinfo}}>
            {children}
        </Context.Provider>
        
    )
}
export default AuthProvider