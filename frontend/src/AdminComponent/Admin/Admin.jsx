import React, { useEffect } from 'react'
import { AdminSideBar } from './AdminSideBar'
import { Route, Routes } from 'react-router-dom'
import { RestaurantDashbord } from '../Dashbord/RestaurantDashbord'
import { Orders } from '../Orders/Orders'
import { Events } from '../Events/Events'
import { FoodCategory } from '../FoodCategory/FoodCategory'
import { Ingredients } from '../Ingredients/Ingredients'
import { RestaurantDetails } from './RestaurantDetails'
import { Menu } from '../Menu/Menu'
import CreateMenuForm from '../Menu/CreateMenuForm'
import { useDispatch, useSelector } from 'react-redux'
import { getRestaurantById, getRestaurantsCategory } from '../../component/State/Restaurant/RestaurantAction'
import { getMenuItemsByRestaurantId } from '../../component/State/Menu/MenuAction'
import { fetchRestaurantsOrder } from '../../component/State/RestaurantOrder/RestaurantOrderAction'

export const Admin = () => {
    const dispatch = useDispatch()
    const jwt= localStorage.getItem("jwt")
    const {restaurant} = useSelector(store => store)
    const handleClose= () => {

    }
    useEffect(() => {
        dispatch(getRestaurantsCategory({
            jwt,
            restaurantId: restaurant.userRestaurant?.id,
        }));
        dispatch(fetchRestaurantsOrder({
            jwt, restaurantId: restaurant.userRestaurant?.id,
        }))
        
    },[]);
  return (
    <div>
        <div className='lg:flex justify-between'>
            <div>
                <AdminSideBar handleClose={handleClose}/>
            </div>
            <div className='lg:w-[80%]'>
                <Routes>
                    <Route path="/" element={<RestaurantDashbord/>}/>
                    <Route path="/orders" element={<Orders/>}/>
                    <Route path="/menu" element={<Menu/>}/>
                    <Route path="/category" element={<FoodCategory/>}/>
                    <Route path="/ingredients" element={<Ingredients/>}/>
                    <Route path="/events" element={<Events/>}/>
                    <Route path="/details" element={<RestaurantDetails/>}/>
                    <Route path="/add-menu" element={<CreateMenuForm/>}/>
                    
                </Routes>
            </div>
        </div>
    </div>
  )
}
