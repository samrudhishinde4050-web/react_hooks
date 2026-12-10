import React, { useState } from 'react'
import { useEffect } from 'react';

const UseEffectDigitalClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() =>{
        const clock = setInterval(() =>{
            setTime(new Date())
        },1000);
        return () =>{
            clearInterval(clock);
        }
    },[]);
  return (
    <div>
        <h1>Digital Clock</h1>
        <h3 className='text-warning'>{time.toLocaleTimeString()}</h3><hr />
        <h4 className='text-success'>{time.toLocaleDateString()}</h4>
    </div>
  )
}

export default UseEffectDigitalClock