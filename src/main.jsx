import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'
import Home from './Pages/Home.jsx'
import Layouts from './assets/Layouts/Layouts.jsx'
import PlantDetails from './Pages/PlantDetails.jsx'
import axios from 'axios'
import LoadingSpinner from './Components/LoadingSpinner.jsx'
import Cart from './Pages/Cart.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Layouts,
    hydrateFallbackElement: <LoadingSpinner></LoadingSpinner>,
    children: [
      {
        index:true,
        element:<Home></Home>,
        loader: () => fetch( 'https://openapi.programming-hero.com/api/plants')
      },
      {
        path: '/home',
        element: <Home></Home>
      },
      {
        path: '/plant-details/:id',
        loader: ({params}) => axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
        Component: PlantDetails,
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/cart',
        element: <Cart></Cart>
      }
    ]
  },


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
