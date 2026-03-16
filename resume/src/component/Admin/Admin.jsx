import React, { useEffect, useState } from 'react'
import style from "./Admin.module.css"
import withAuthHOC from '../../Utills/HOC/withauth'
import axios from '../../Utills/HOC/axios';
function Admin() {
  const [newadmin, setnewadmin] = useState([]);
  const [load, setload] = useState(false);
  useEffect(() => {
    const admindata = async () => {
      try {
        const answer = await axios.get('/api/resume/get')
        console.log(answer.data);
        setnewadmin(answer.data.resume);

      } catch (err) {
        console.log(err);
      }
    }
    admindata();
  }, [])
  return (
    <div className={style.Admin}>
      <div className={style.admbkl}>
        {
          newadmin.map((itm, idx) => {
            return (
              <div className={style.card}>
                <h2>{itm?.user?.name}</h2>
                <p style={{ color: "blue" }}>{itm?.user?.email}</p>
                <h3>Score:{itm?.score}%</h3>
                <p>{itm?.feedback}</p>
              </div>
            )
          })
        }




      </div>
    </div>
  )
}

export default withAuthHOC(Admin)