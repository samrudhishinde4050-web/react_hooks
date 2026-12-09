
import React, { useState } from 'react'

const Bgcolo = () => {

    const [color, setColor] = useState("white");

    return (
        <div style={{
            backgroundColor: color,
            height: "100vh",
            textAlign: "center",
            padding: "30px"
        }}>

            <h2>Background Color Change</h2>

            <button className='btn btn-danger m-2'
                onClick={() => setColor("red")}>
                Red
            </button>

            <button className='btn btn-success m-2'
                onClick={() => setColor("green")}>
                Green
            </button>

            <button className='btn btn-primary m-2'
                onClick={() => setColor("blue")}>
                Blue
            </button>
            <button></button>

            <h3>Selected Color: {color}</h3>

        </div>
    )
}

export default Bgcolo
