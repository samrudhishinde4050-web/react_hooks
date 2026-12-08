import React, { useState } from 'react'

const StudentDetailsObject = () => {
    const[student, setStudent] = useState({
        name :"Vamini",
        age : 2,
        city : "Pune",
        course : "MERN Stack"
    })
  return (
    <div>
        <div className="container">
            <h3>{student.name}</h3>
             <h3>{student.age}</h3>
            <h3>{student.city}</h3>
            <h3>{student.course}</h3>

        </div>
    </div>
  )
}

export default StudentDetailsObject