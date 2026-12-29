// File: src/Routes/AppRoute.jsx
// EN: Centralized route configuration mapping URL paths to page components.
// HI: Centralized routing file jo URL paths ko unke page components se map karti hai.

// EN: Import React, React Router components, and all page components.
// HI: React, Routes/Route, aur saare page components import kar rahe hain.
import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Cart from '../Pages/Cart'
import Shop from '../Pages/Shop'
import Login from '../Pages/Login'
import Register from '../Pages/Register'
import SuccessfulOrder from '../Pages/SuccessfulOrder'
import NotFound from '../Pages/NotFound'
import Home from '../Pages/Home'
import ProductDetails from '../Pages/ProductDetails'
import Payment from '../Pages/Payment'
import CheckOut from '../Pages/CheckOut'
import Order from '../Pages/Order'
import MyProfile from '../Pages/MyProfille'
import MyAddress from '../Pages/MyAddress'

// EN: AppRoute component defining all public, shopping, auth, order, and account routes.
// HI: AppRoute component jo public, shopping, auth, order, aur account ke saare routes define karta hai.
const AppRoute = () => {
  return (
    <div>
        {/* EN: Route table matching the current URL path to its corresponding page. */}
        {/* HI: Current URL path ke hisaab se matching page component render karta hai. */}
        <Routes>
            {/* EN: Main storefront and product browsing routes. */}
            {/* HI: Main storefront aur product dekhne ke routes. */}
            <Route path="/" element = {<Home />}/>
            <Route path="/shop" element = {<Shop />}/>
            <Route path="/product/:id" element = {<ProductDetails />}/>
            <Route path="/cart" element = {<Cart/>}/>
            {/* EN: User authentication routes. */}
            {/* HI: User login aur registration ke routes. */}
            <Route path="/login" element = {<Login />}/>
            <Route path="/register" element = {<Register />}/>
            {/* EN: Checkout, payment, and order confirmation routes. */}
            {/* HI: Checkout, payment, aur order success ke routes. */}
            <Route path="/order-success" element = {<SuccessfulOrder/>}/>
            <Route path="/payment" element = {<Payment />}/>
            <Route path="/checkout" element = {<CheckOut/>}/>
            {/* EN: User account management and order history routes. */}
            {/* HI: User profile, address, aur order history ke routes. */}
            <Route path="/myorders" element = {<Order/>}/>
            <Route path="/myprofile" element = {<MyProfile />}/>
            <Route path="/myaddress" element = {<MyAddress />}/>
            {/* EN: Catch-all fallback route for unmatched URLs. */}
            {/* HI: Kisi bhi galat/unknown URL ke liye 404 NotFound page. */}
            <Route path='/*'  element={<NotFound/>}/>
        </Routes>
    </div>
  )
}

// EN: Export AppRoute as the default export for use in App.jsx.
// HI: App.jsx mein use karne ke liye AppRoute ko default export kar rahe hain.
export default AppRoute