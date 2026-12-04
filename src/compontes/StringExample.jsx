import React from 'react'
import { useState } from 'react'

const StringExample = () => {
    const[name ,setName] = useState("Sam");
    const[city, setCity] = useState("Kolhapur");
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
            </div>
        </div>
    </div>
  )
}

export default StringExample