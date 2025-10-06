import React, { use } from 'react';
import { CartContext } from '../assets/Providers/CartContext';


const Cart = () => {
    const {cart, setCart} = use(CartContext)
    return (
        <div>
            {
                cart.map(plant=><p> {plant.name}</p>)
            }
        </div>
    );
};

export default Cart;