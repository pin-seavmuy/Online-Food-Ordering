import logo from './logo.svg';
import './App.css';
import  Navbar  from './component/NavBar/Navbar';
import { ThemeProvider } from '@emotion/react';
import { darkTheme } from './Theme/DarkTheme';
import { CssBaseline } from '@mui/material';
import  Home  from './component/Home/Home';
import RestaurantDetail from './component/Restaurant/RestaurantDetail';
import Cart from './component/Cart/Cart'
import Profile from './component/Profile/Profile';
import { CustomerRoute } from './Router/CustomerRoute';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUser } from './component/State/Authentication/Action';
import { findCart } from './component/State/Cart/CartAction';
import { Router } from 'react-router-dom';
import { Routers } from './Router/Routers';
import { getRestaurantById, getRestaurantByUserId } from './component/State/Restaurant/RestaurantAction';


function App() {
  const dispatch = useDispatch()
  const jwt = localStorage.getItem("jwt")
  const {auth} = useSelector(store=>store)
  
  useEffect(()=> {
    dispatch(getUser(auth.jwt || jwt));
    dispatch(findCart(jwt));
  }, [auth.jwt]);

  useEffect(()=>{
    dispatch(getRestaurantByUserId(auth.jwt || jwt));
    
  },[auth.user]);

  return (
    <ThemeProvider theme={darkTheme} >
      <CssBaseline></CssBaseline>
    {/* <Navbar/> */}
    {/* <Home></Home> */}
    {/* <RestaurantDetail></RestaurantDetail> */}
    {/* <Cart></Cart> */}
    {/* <Profile/> */}
    {/* <CustomerRoute/> */}
    <Routers/>

    </ThemeProvider>
  );
}

export default App;
