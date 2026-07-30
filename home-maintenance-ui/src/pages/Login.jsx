import React, { useState } from 'react'
import { login } from '../api/authService'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            const response = await login({ email, password })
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
    </div>
  )
}

export default Login