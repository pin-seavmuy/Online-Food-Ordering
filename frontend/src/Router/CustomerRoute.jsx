import React from 'react'
import Navbar from '../component/NavBar/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from '../component/Home/Home';
import RestaurantDetail from '../component/Restaurant/RestaurantDetail';
import Cart from '../component/Cart/Cart';
import Profile from '../component/Profile/Profile';
import { Auth } from '../component/Auth/Auth';
import { PayementSuccess } from '../component/PaymentSuccess/PayementSuccess';

export const CustomerRoute = () => {
  return (
    <div>
        <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/account/:register' element={<Home/>}/>
            <Route path='/restaurant/:city/:title/:id' element={<RestaurantDetail/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/my-profile/*' element={<Profile/>}/>
            <Route path='/payment/success/:id' element={<PayementSuccess/>}/>
        </Routes>
        <Auth/>
    </div>
  )
}
