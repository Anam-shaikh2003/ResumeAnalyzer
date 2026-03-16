import React, { useContext, useState } from 'react'
import style from "./Dashboard.module.css"
import SsidChartIcon from '@mui/icons-material/SsidChart';
import Skeleton from '@mui/material/Skeleton';
import withAuthHOC from '../../Utills/HOC/withauth';
import { Context } from '../../Utills/HOC/Context';
import axios from '../../Utills/HOC/axios';

function Dashboard() {
  const [uploadfile , setuploadfile] =useState("Upload your resume");
  const [loading , setloading]= useState(false);
  const [resumefile , setresumefile] = useState(null);
  const [jobDesc , setjobDesc]  = useState("");
  const [result , setresult] = useState(null);
  const {userinfo} = useContext(Context)

  const handlefile = (e)=>{
    setresumefile(e.target.files[0])
    setuploadfile(e.target.files[0].name)
  }
  const handleupload = async()=>{
    setresult(null);
    if(!jobDesc || !resumefile){
      alter("Please fill job Description & upload Resume");
      return;
    }
    const formdata = new FormData();
    formdata.append("resume" , resumefile);
    formdata.append("job_desc",jobDesc);
    formdata.append("user", userinfo._id);
    setloading(true);
    try{
      const result = await axios.post('/api/resume/addResume',formdata);
      setresult(result.data.data)
    }catch(err){
      console.log(err)
    }finally{
      setloading(false)
    }
  }
  return (
    <div className={style.Dashboard}>
      <div className={style.dashleft}>
        <div className={style.heading}>Smart Resume Screening</div>
        <div className={style.title}>Resume Match Score</div>

        <div className={style.alter}>important instruction:
          <div className={style.instruct}>
              <div>Please paste the complete job description in the "job description" field before submitting.</div>
              <div>only PDF format (.pdf) resume are accepted.</div>
          </div>
        </div>

        <div className={style.resume}>
          <div className={style.resumesec}>{uploadfile}</div>
          <div className={style.input}>
            <label className={style.label} htmlFor='inputfield'>Upload Resume</label>
            <input type='file' accept='.pdf' id='inputfield' onChange={handlefile}/>
          </div>
        </div>
        <div className={style.jobdesc}>
            <textarea value={jobDesc} onChange={(e)=>{setjobDesc(e.target.value)}} className={style.text} placeholder='paste your job description' rows={10} cols={50}/>
            <div className={style.analyze} onClick={handleupload}>Analyze</div>
        </div>
        
      </div>

      <div className={style.right}>
        <div className={style.righttop}>
          <div> Analyze with AI</div>
          <img className={style.img} src={userinfo?.photo}  referrerPolicy="no-referrer"/>
          <h2>{userinfo?.name}</h2>

        </div>

        {result && 
              <div className={style.right}>
        <div className={style.righttop}>
          <div> Result</div>
          <div style={{display:"flex", justifyContent:"center" , alignItems:"center"}}>
            <h2>{result?.score}% </h2>
            <SsidChartIcon sx={{fontSize:20}}/>
          </div>
          <div>
             <h3>Feedback</h3>
             <p>{result?.feedback}</p>
          </div>
          
        </div>
      </div>
        }
      {
        loading &&  <Skeleton variant='rectangular' sx={{borderRadius:'20px'}} width={280} height={280}/>
      }

      </div>

     
      
    </div>
  )
}

export default withAuthHOC(Dashboard);