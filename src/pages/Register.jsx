import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {

    const navigate = useNavigate()

    const[name, setName] = useState("")
    const[email,setEmail] = useState("")
    const[password, setPassword] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(name);
        console.log(email);
        console.log(password);

        setEmail('')
        setName('')
        setPassword('')
        navigate('/login')
    }

  return (
    <div>
       <form onSubmit={handleSubmit} className="auth-form">
         <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Please enter your name....'/>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Please enter your email....'/>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Please enter your password....'/>
        <button type='submit'>Register</button>
       </form>
    </div>
  )
}

export default Register