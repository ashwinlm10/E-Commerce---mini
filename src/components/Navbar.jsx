import React, { useContext } from 'react'
import { Link } from "react-router-dom";
import { CartContext } from '../context/CartContext';

const Navbar = () => {

  const {cart} = useContext(CartContext)

  return (
    <div className='navbar'>
        <ul>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            <li><Link to='/products'>Products</Link></li>
            <li><Link to='/cart'>Cart ({cart.length})</Link></li>
        </ul>
        <button>Login</button>
    </div>
  )
}

export default Navbar