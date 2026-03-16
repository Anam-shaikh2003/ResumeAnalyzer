import React, { useContext } from 'react'
import style from "./Sidebar.module.css"
import ArticleIcon from '@mui/icons-material/Article';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HistoryIcon from '@mui/icons-material/History';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LoginIcon from '@mui/icons-material/Login';
import { Link,useLocation , useNavigate } from 'react-router-dom';
import { Context } from '../../Utills/HOC/Context';

function Sidebar() {
    const location=useLocation();
    const navigate = useNavigate();
    const {login,setLogin,userinfo,setUserinfo} = useContext(Context)

    const handlelogout = ()=>{
        localStorage.clear();
        setLogin(false);
        setUserinfo(null);
        navigate('/')

    }
  return (
    
    <div className={style.sidebar}>
        <div className={style.sidebaricon}>
             <ArticleIcon sx={{fontSize:54,marginBottom:2}}/>
            <div className={style.sidetop}>Resume Screening</div>
        </div>
        <div className={style.sideoptionblock}>
            <Link to={'/dashboard'} className={[style.sideoption, location.pathname === '/dashboard'?style.selectoption:null].join(' ')}>
                <DashboardIcon sx={{fontSize:22}}/>
                Dashboard
            </Link>
            <Link to={'/history'} className={[style.sideoption , location.pathname === '/history'?style.selectoption:null].join(' ')}>
                <HistoryIcon/>
                History
            </Link>
           {userinfo?.role === 'admin' && 
                 <Link to={'/admin'} className={[style.sideoption, location.pathname === '/admin'?style.selectoption:null].join(' ')}>
                <AdminPanelSettingsIcon />
                Admin
            </Link>
           }
            <div onClick={handlelogout} className={style.sideoption}>
                
                <LoginIcon />
                Logout
            </div>
        </div>
       
    </div>
  )
}

export default Sidebar