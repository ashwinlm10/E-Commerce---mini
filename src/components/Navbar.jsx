import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'

const Navbar = () => {
  const { cart } = useContext(CartContext)
  const { user, logout } = useContext(AuthContext)

  const emailName = user ? user.email.split("@")[0] : ""
  const name = emailName.charAt(0).toUpperCase() + emailName.slice(1)

  return (
    <div className='navbar'>
      <Link to='/' className='logo'>ShopEasy</Link>

      <ul>
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
        {user && (
          <>
            <li><Link to='/products'>Products</Link></li>
            <li><Link to='/cart'>Cart ({cart.length})</Link></li>
          </>
        )}
      </ul>

      <div className='nav-right'>
        {user ? (
          <>
            <span>Welcome back, {name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to='/login'>Login</Link>
            <Link to='/register'>Register</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Navbar