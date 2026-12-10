import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const UseEffectEmpty = () => {
    const [count, setCount] = useState(0);
    
        useEffect(() =>{
            console.log("Component Rendred..")
        },[]);
  return (
    <div>
        <h1>Empty Dependecy Array</h1>
        <div className="container">

        <h3>Count : {count}</h3>
        <button onClick={() =>setCount(count + 1)}>Increment</button>
    </div>
    </div>
  )
}

export default UseEffectEmpty