import React, { useState } from 'react'

const InputState = () => {
    const[name, setName] = useState("")
    const[email, setEmail] = useState("")
  return (
    <div>
        <div className="conatiner">
            <input
            className='form-control'
            placeholder='Enter Name'
            value={name}
            onChange={(e) => setName(e.target.value)}/>
            <h3 className='mt-5'>Helloo It's {name}</h3>
            <hr /><hr />

            <input
            className='form-control'
            placeholder='Enter Your Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}/>
            <h3 className='mt-5'>My Email is: {email}</h3>

        </div>
    </div>
  )
}

export default InputState