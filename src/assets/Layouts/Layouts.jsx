import React, { useState } from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../../Components/Navbar';
import Footer from '../../Components/Footer';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { CartContext } from '../Providers/CartContext';



const Layouts = () => {
    const [cart, setCart] = useState([])
    const navigation = useNavigation()

    
    return (
          <CartContext.Provider value={{cart, setCart}}>
            <Navbar></Navbar>
            {
                navigation?.state === "loading" ? <LoadingSpinner></LoadingSpinner> : <main className=' min-h-[calc(100vh-285px)]'> 
               
                <Outlet>

                </Outlet>
            </main>
            }
            <Footer></Footer>
        </CartContext.Provider>
    );
};

export default Layouts;