import React from 'react'
import { useState } from 'react'

const BooleanExample = () => {
    const [showPassword,setshowPassword]=useState(false);

    const [liked, setLiked] = useState(false);

    
  return (
    <div>
       <div className="container">
        <div className="row">
            <h2>Show Password</h2>
            <input type={showPassword ? "text" : "password"} className='form-control ' value="admin123" readOnly/>
            <button className="btn btn-primary col-md-3 m-2" onClick={() => setshowPassword(!showPassword)}>
                {showPassword ? "Hide Password" : "Show Password"}
            </button>
            <hr /><hr />
            <h2>{liked ? "❤️Liked" : "🖤 Unliked "}</h2>
            <button className='btn btn-danger' onClick={() => setLiked(!liked)}>
                {liked ? "unlike" : "like"}
            </button>
            <hr />
        </div>
       </div>
    </div>
    
  )
}

export default BooleanExample