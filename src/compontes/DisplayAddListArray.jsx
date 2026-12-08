import React, { useState } from 'react'

export const DisplayAddListArray = () => {
        const [items, setItems] = useState(["HTML", "JAVA", "CSS", "Bootstrap"]);
        const addItem =() =>{
            setItems([...items, "React Js", "JS", "Bootstrap"])
        }
    
  return (
    <div>
           <div className="container">
            <h1>Technologies List</h1>
            {items.map((item, index) => (
                <p key ={index}>{item}</p>
            ))}
            <button className='btn btn-success' onClick={addItem}>Add Technogies</button>
        </div>
    </div>
  )
}
export default DisplayAddListArray
