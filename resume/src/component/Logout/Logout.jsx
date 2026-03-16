import React, { useContext } from 'react'
import style from './Logout.module.css'
import GoogleIcon from '@mui/icons-material/Google';
import KeyIcon from '@mui/icons-material/Key';
import { auth, provider } from '../../Utills/HOC/Firebase';
import { signInWithPopup } from 'firebase/auth';
import { Context } from '../../Utills/HOC/Context';
import { useNavigate} from 'react-router-dom'
import axios from '../../Utills/HOC/axios'

function Logout() {
  
  const { login, setLogin, userinfo, setUserinfo } = useContext(Context);
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
       const result = await signInWithPopup(auth, provider);
       const user = result.user;
      const userdata = {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL
      }
      await axios.post('/api/user',userdata).then((response)=>{
        setUserinfo(response.data.user)
        localStorage.setItem("userinfo",JSON.stringify(response.data.user))
      }).catch(err=>{
        console.log("error is:",err)
      })
      
      setLogin(true)
      
      localStorage.setItem("islogin","true")
      
      navigate('/dashboard')

    } catch (err) {
      alert("something went wrong")
      console.log(err);

    }

  }

  return (

    <div className={style.Logout}>
      <div className={style.loginblock}>
        <div className={style.card}>
          <h2>Logout </h2>
          <KeyIcon />
        </div>

        <div className={style.googlebtn} onClick={handleLogin}><GoogleIcon sx={{ fontSize: 20, color: "red" }} />
          Signin with google</div>
      </div>
    </div>
  )
}

export default Logout