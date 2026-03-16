const express = require('express');
const cors = require('cors')
const app = express()
const PORT = 4000

require('./conn');
app.use(express.json());
app.use(cors({
    credentials : true,
    origin : "http://localhost:5173"
}))

const userdata = require('./Router/user')
const resumedata = require('./Router/resume')

app.use('/api/user',userdata)
app.use('/api/resume',resumedata)

app.listen(PORT,()=>{
    console.log("our backend start",PORT);
    
})