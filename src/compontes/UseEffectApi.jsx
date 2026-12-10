import React, { use, useEffect } from 'react'
import { useState } from 'react'

const UseEffectApi = () => {
    const [user, setUser] =useState([]);

    const[loadling, setLoadling] = useState(true);

    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/users")

        .then(response =>{
            if(!response.ok){
                throw new Error("Failed to fetch User");
            }
            return response.json();
        })

        .then(data =>{
            setUser(data);
            setLoadling(false);
        })

        .catch(error =>{
            console.log(error);
            setLoadling(false);
        });
        
    },[]);
  return (
    <div>
        <h1>Fetch API Data</h1>
        {loadling ? (
            <h5>Loadling User...</h5>
        ) : (
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {user.map(user =>(
                        <tr key={user.ID}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
  )
}

// SetUser :- Store the responses

export default UseEffectApi