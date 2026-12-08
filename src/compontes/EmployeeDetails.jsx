import React, { useState } from 'react'

const EmployeeDetails = () => {
    const[employee, setEmployee] = useState({
                name :"Vrunda",
                age : 23,
               desgination : "Manager",
                Salary : 5000
            });

            const updateSalary = () =>{
                setEmployee(prev =>({
                    ...prev,
                    age: prev.age + 5000
                }))
            }
  return (
    <div>
         <div className="container">
            <h3>{employee.name}</h3>
             <h3>{employee.age}</h3>
            <h3>{employee.desgination }</h3>
            <h3>{employee.salary}</h3>
            <button className='btn btn-success' onClick={updateSalary}>Update Salary</button>

        </div>
    </div>
    
  )
}

export default EmployeeDetails