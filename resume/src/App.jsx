import { Route, Routes } from 'react-router-dom'
import './App.css'
import Sidebar from './component/Sidebar/Sidebar'
import Dashboard from './component/Dashboard/Dashboard'
import History from './component/History/History'
import Admin from './component/Admin/Admin'
import Logout from './component/Logout/Logout'

function App() {
  
  return (
    <>
    <div className='App'>
        <Sidebar/>
        <Routes>
          <Route path='/' element={<Logout/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/history' element={<History/>}/>
          <Route path='/admin' element={<Admin/>}/>
          
        </Routes>
    </div>
      
    </>
  )
}

export default App
