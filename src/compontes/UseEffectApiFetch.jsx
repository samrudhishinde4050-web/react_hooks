
import React, { useEffect, useState } from 'react';

const UseEffectApiFetch = () => {

    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/comments")

            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch User");
                }
                return response.json();
            })

            .then(data => {
                setUser(data);
                setLoading(false);
            })

            .catch(error => {
                console.log(error);
                setLoading(false);
            });

    }, []);

    return (
        <div className="container mt-4">

            <h1>Fetch API Data</h1>

            {loading ? (
                <h5>Loading Users...</h5>
            ) : (
                <table className="table table-bordered ">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Body</th>
                        </tr>
                    </thead>

                    <tbody>
                        {user.map(item => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.body}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            )}

        </div>
    );
};

export default UseEffectApiFetch;
