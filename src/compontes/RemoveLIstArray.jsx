
import React, { useState } from 'react'

const RemoveLIstArray = () => {

    const [items, setItems] = useState(["HTML", "JAVA", "CSS", "Bootstrap"]);

    const deleteItem = (index) => {
        setItems(items.filter((item, i) => i !== index))
    }

    return (
        <div>
            <div className="container">
                <h1>Technologies List</h1>

                {items.map((item, index) => (
                    <div key={index}>
                        <p>{item}</p>

                        <button className='btn btn-success' onClick={() => deleteItem(index)} >Delete Technologies</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RemoveLIstArray
