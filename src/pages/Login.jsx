import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const[email, setEmail] = useState('')
    const[password, setPassword] = useState('')
    const navigate = useNavigate()

    const {login } = useContext(AuthContext)

    const handleLogin = (e) => {
        e.preventDefault()

        login(email)
        setEmail('')
        setPassword('')
        navigate('/')
    }


  return (
    <div>
        <form onSubmit={handleLogin} className="auth-form">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Please enter your email....'/>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Please enter your password....'/>
            <button type='submit'>Login</button>
        </form>
    </div>
  )
}

export default Login