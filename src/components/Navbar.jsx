import React, { useState } from 'react'
import { FaShoppingCart,FaSearch,FaBars, FaTimes ,FaUser  } from "react-icons/fa";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import '../css/Navbar.css'
import freshMartLogo from '../assets/freshmart-logo.svg'
const Navbar = () => {
  const [menuOpen,setMenuOpen]=useState(false)
  const [search,setSearch]=useState("")
  const [user, setUser] = useState(
  JSON.parse(localStorage.getItem('loggedInUser'))
);
const handleLogout = () => {
  localStorage.removeItem('loggedInUser');
  setUser(null);
  navigate('/');
  setMenuOpen(false);
  alert('Logout Successful!');
};
  const navigate=useNavigate()
  const handleSearch=(e)=>{
    e.preventDefault()
    if(search.trim()){
      navigate(`/shop?search=${encodeURIComponent(search)}`)
    }
  }
  const closeMenu=()=>{
    setMenuOpen(false)
  }
  return (
    <nav className='navbar-container'>
      <div className="navbar-logo">
        <Link to="/" onClick={closeMenu}>
          <img src={freshMartLogo} alt="FreshMart" />
        </Link>
      </div>
   <button className='menu-toggle' aria-label='Toggle navigation' onClick={()=>setMenuOpen(!menuOpen)}>
    {menuOpen?<FaTimes/>:<FaBars/>}
   </button>
   <div className={`navbar-content ${menuOpen?'active':''}`}>
    <div className="navbar-links">
      <NavLink to='/' onClick={closeMenu}>Home</NavLink>
      <NavLink to='/shop' onClick={closeMenu}>Shop</NavLink>
      <a href='#about' onClick={closeMenu}>About</a>
      <a href='#contact' onClick={closeMenu}>Contact</a>
    </div>
    <form className='navbar-search' onSubmit={handleSearch}>
      <input type="text"
      placeholder='search vegetable, fruits'
      value={search}
      onChange={(e)=>setSearch(e.target.value)} />
      <button type='submit' aria-label='search'><FaSearch/></button>
</form>
<div className="navbar-actions">
  <Link to='/cart' onClick={closeMenu}><FaShoppingCart/>
  <span className='cart-count'>0</span>
  
  </Link>
   {user ? (
    <div className="user-menu">

      <span className="welcome-user">
        <FaUser /> Hello, {user.name}
      </span>

      <Link to="/my-profile" onClick={closeMenu}>
        My Profile
      </Link>

      <Link to="/my-orders" onClick={closeMenu}>
        My Orders
      </Link>

      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>

    </div>
  ) : (
    <>
      <Link to="/login" className="login-btn" onClick={closeMenu}>
        <FaUser /> Login
      </Link>

      <Link to="/register" className="register-btn" onClick={closeMenu}>
        Register
      </Link>
    </>
  )}

</div>



   </div>
      
    </nav>
  )
}
export default Navbar