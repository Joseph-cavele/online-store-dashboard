

import {BrowserRouter,Routes,Route} from 'react-router-dom'

import { Dashboard } from './Components/DashboardLayout/Dashboard'
import { EmailDashboard } from './Components/DashboardContents/Emaildashboard'
import { EmailDashboardLayout } from './EmailComponent/Emaillayoutdashboard/EmailLayoutdashboard'









 const App = () => {
  return (
    <div className='bg-slate-100'>
   
    <BrowserRouter>
     
    <Routes>
      
      
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path= "/dashboard/emailmarketing" element={<EmailDashboardLayout/>}/>
      
    
    

    
    </Routes>
     
    
    
    </BrowserRouter>
   
    

      
        
    </div>
  )
}

export default App  