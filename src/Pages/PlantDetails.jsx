import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
import { data, useLoaderData, useLocation, useParams } from 'react-router';
import { CartContext } from '../assets/Providers/CartContext';


const PlantDetails = () => {
    const {cart, setCart} = use(CartContext)
    // const [cart, setCart] = useState([])
//   const {id} = useParams()
  
//         const [plant, setPlant] = useState({})
//     useEffect(()=> {
//     //     fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
//     //     .then(res=>res.json())
//     //     .then(data=> setPlant (data?.plants)
//     //     )
    

//     axios(`https://openapi.programming-hero.com/api/plant/${id}`) .then(data=> setPlant(data.data.plants))

// }, [id])
const location = useLocation()
console.log(location.state);


// const {data} = useLoaderData()
 const {name, description, price, category, image} = location?.state || {}
    
    return (
        <div className="card bg-base-100 max-w-5xl mx-auto shadow-sm">
            <figure className=' h-100 overflow-hidden'>
                <img className='w-full h-full object-cover'
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{category}</p>
                <p>{price}</p>
                <div className="card-actions justify-end">
                    <button onClick={()=>setCart((prev)=>[...prev, location?.state])} className="btn btn-primary">Add to cart</button>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;