import React, { useState } from 'react'

const BooleanExample2 = () => {
    const[dark, setDark] = useState(false);
  return (
    <div>
   <div className={`container p-3 mt-5 ${dark ? "bg-dark text-white" : "bg-light text-dark"}`}></div>
   <h3>{dark ? "Dark Mode" : "Light Mode"}</h3>
   <h2>Welcome To My Village</h2>
   <button className='btn btn-primary' onClick={() => setDark(!dark)}>Change theme</button>
    </div>
  )
}

export default BooleanExample2