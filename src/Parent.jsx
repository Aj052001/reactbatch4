import React from 'react'
import Child from './Child'

export default function Parent({user}) {
    console.log(user)
  return (
    <>

    <h1>parent</h1>
    
      <Child user = {user}/>
    
    </>
  )
}
