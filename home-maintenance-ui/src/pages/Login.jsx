import React, { useState } from 'react'
import authService from '../api/authService'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const { login } = useAuth()

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const response = await authService.login({ email, password })

            login(response.token)
            navigate('/')
        } catch (error) {
            console.error(error)
        }
    }
  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
            <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button>Log In</button>
        </form>

        <p>Don't have an account? <Link to={'/register'} className='underline text-blue-500'>Register Here</Link></p>
    </div>
  )
}

export default Login