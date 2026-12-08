import React, { useState } from 'react'

const StudentUpadateData = () => {
     const[student, setStudent] = useState({
            name :"Vamini",
            age : 2,
            city : "Pune",
            course : "MERN Stack"
        });
        const updateStudent = () =>{
            setStudent({...student, age :22})
        }
        
  return (
    <div>
        <div className="container">
            <h3>{student.name}</h3>
             <h3>{student.age}</h3>
            <h3>{student.city}</h3>
            <h3>{student.course}</h3>
            <button className='btn btn-success' onClick={updateStudent}>Update Age</button>

        </div>
    </div>
  )
}

export default StudentUpadateData