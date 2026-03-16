import { useContext, useEffect } from "react";
import {useNavigate} from "react-router-dom"
import { Context } from "./Context";

const withAuthHOC = (WrappedComponent)=>{
    
    return(props)=>{
        const nevigation = useNavigate();
        const {setLogin} = useContext(Context)
        useEffect(()=>{
            const islogin = localStorage.getItem('islogin');
            if(!islogin){
                setLogin(false)
                nevigation('/')
                return;
            }
        },[nevigation])
        return <WrappedComponent {...props}/>
    }
}
export default withAuthHOC;