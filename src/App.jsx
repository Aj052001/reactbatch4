import React from 'react'
import Form from './components/Form'
import Data from './components/Data'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Mainlayout from './Layouts/Mainlayout'
import Authlayout from './Layouts/Authlayout'


export default function App() {
  return (
   <>
 
   <Routes>
    
     <Route path='/' element={<Mainlayout/>}>
       <Route index element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/data' element={<Data/>}/>
    <Route path='/form' element={<Form/>}/>
    

     </Route>


       <Route path='/login' element={<Authlayout/>}>
      
    <Route index element={<Login/>}/>
    

     </Route>
  
    
   </Routes>
  
    
    </>
  )
}
