import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const UseEffectWithDepencyArray = () => {
     const [count, setCount] = useState(0);
        
            useEffect(() =>{
                console.log("Count Change", count)
            },[count]);
  return (
    <div>
         <h1>With Dependecy Array</h1>
        <div className="container">

        <h3>Count : {count}</h3>
        <button onClick={() =>setCount(count + 1)}>Increment</button>
    </div>
    </div>
  )
}

export default UseEffectWithDepencyArray