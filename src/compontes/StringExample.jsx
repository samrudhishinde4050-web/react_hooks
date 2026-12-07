import React from 'react'
import { useState } from 'react'

const StringExample = () => {
    const[name ,setName] = useState("Sam");
    const[city, setCity] = useState("Kolhapur");
    const[email, setEmail] = useState("")
  return (
    <div>
        <div className="conatainer">
            <div className='row'>
                <h2>Change Name</h2>
                <h4>Hello, {name}</h4>

                <button className='btn btn-warning col-md-2' onClick={() => setName("Vamini")}>Change Name</button><br />
                <hr /><hr />
                <h2>Change City</h2>
                <h4>Welcome, {city}</h4>

                <button className='btn btn-warning col-md-2' onClick={() => setCity("Pune")}>Change City</button>
                <hr/> <hr/>
                   <h2>Live Email Input</h2>
                   <label className="form-label">Enter Your Email:</label>
                   <input type ="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                   <div className='mt-3'>
                    <h4>Your Email:</h4>
                    <h5 className='text-primary'>{email}</h5>
                   </div>

                   <button className='btn btn-danger col-md-4 mt-2' onClick={() => setEmail("")}>Clear Email</button>
            </div>
        </div>
    </div>
  )
}

export default StringExample