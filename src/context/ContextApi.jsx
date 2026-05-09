import React, { createContext, useContext, useState } from 'react'


 const AppContext = createContext()


export default function ContextApi({children}) {
      const [fruits, setFruits] = useState(["apple","banana","grapes"])
      const [user,setUser] = useState({ 
        name:"",
        email:"",
        password:""
      })

     
      
  return (
    <AppContext.Provider value={{fruits,setFruits,user,setUser}}>
      {children}
    </AppContext.Provider>
  )
}

export function helper() {
  const data = useContext(AppContext)
  return data;  
}


