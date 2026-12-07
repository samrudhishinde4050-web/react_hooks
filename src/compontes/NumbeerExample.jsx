
import { use } from 'react';
import { useState } from 'react'

const NumbeerExample = () => {
    const[count, setCount] = useState(0);
    const[quantity, setQuantity] = useState(0);
    const[age, setAge] = useState(10);


    const[price, setPrice]= useState(100);
  return (
    <div>
        <h2>Example counter</h2>
        <div className='card'>
          <h3>Count : {count}</h3>
          <button className="btn btn-warning col-md-2" onClick={() => setCount(count + 1)}>+</button>
           <button className="btn btn-success col-md-2" onClick={() => setCount(count - 1)}>-</button>
        </div>

        <div>
            <h3>Product Quantity</h3>
            <h3>Product Quantity :{quantity}</h3>
            <button className="btn btn-warning " onClick={() => setQuantity(count + 1)}>+</button>
            <button className="btn btn-success " disabled={quantity === 1}onClick={() => setQuantity(count - 1)}>-</button>

        </div>

        <div>
            <h2>Price Calculator</h2>
            <h3>price Calculator :{price}</h3>
            <button className="btn btn-warning col-md-3" onClick={() => setPrice(price + 100)}>Add 100</button>
            <button className="btn btn-success col-md-3" disabled={price === 100}onClick={() => setPrice(price - 100)}>Mince 100</button>
        </div>

         <div>
            <h2>Age Calculator</h2>
            <h3>Age Calculator :{age}</h3>
            <button className="btn btn-warning col-md-4" onClick={() => setAge(age + 1)}>Increase</button>
            <button className="btn btn-success col-md-4" disabled={age === 10}onClick={() => setAge(age - 1)}>Decrease</button>
        </div>
    </div>


    

  )
}

export default NumbeerExample