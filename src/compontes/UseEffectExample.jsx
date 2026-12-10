import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const UseEffectExample = () => {
    const [count, setCount] = useState(0);

    useEffect(() =>{
        console.log("Component Rendred..")
    });

    
  return (
    //UseEffect is React Hook used to perform side effects in functional components

    //Exampless : API Call
    //Update Documentes
    //Times

    
    <div>
        <h1>No Dependecy or without Dependecy Array</h1>
        <div className="container">

        <h3>Count : {count}</h3>
        <button onClick={() =>setCount(count + 1)}>Increment</button>
    </div>
    </div>
  )
}

export default UseEffectExample