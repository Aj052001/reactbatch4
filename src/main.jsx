import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App'
import ContextApi from './context/ContextApi'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
   <ContextApi>
     <App/>
 </ContextApi>
  
  
  </BrowserRouter>

   
  // </StrictMode>,
)
