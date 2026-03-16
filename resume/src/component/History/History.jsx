import React, { useContext, useEffect, useState } from 'react'
import style from "./History.module.css"
import Skeleton from '@mui/material/Skeleton'
import withAuthHOC from '../../Utills/HOC/withauth'
import axios from '../../Utills/HOC/axios'
import { Context } from '../../Utills/HOC/Context'

function History() {
  const [data, setdata] = useState([]);
  const [loader, setloader] = useState(false);

  const { userinfo } = useContext(Context)

  useEffect(() => {
    const fetchdata = async () => {
      setloader(true);
      try {
        const result = await axios.get(`/api/resume/get/${userinfo?._id}`)
        console.log(result.data.resume)
        setdata(result.data.resume)
      } catch (err) {
        console.log(err);
        alert("something went wrong");
      } finally {
        setloader(false);
      }
    }
    fetchdata();
  }, []);
  return (
    <div className={style.History}>
      <div className={style.histblock}>
        {loader &&
          <Skeleton variant='rectangular' sx={{ borderRadius: '20px' }} width={250} height={250} />
        }
        {
          data.map((item, index) => {
            return (
              <div key={item._id} className={style.card}>
                <div className={style.percentage}>{item.score}%</div>
                {/* <h3>{item.job_desc}</h3> */}
                <p>Resume: {item.resume_name}</p>
                <p>{item.feedback}</p>
                <p>Date: {item.createdAt.slice(0,10)}</p>
              </div>

            )
          })
        }


      </div>
    </div>
  )
}

export default withAuthHOC(History)