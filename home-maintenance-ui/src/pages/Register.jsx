import React, { useState } from 'react'
import authService from '../api/authService'
import { Link, useNavigate } from 'react-router-dom'


const Register = () => {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleRegister = async (e) => {
        e.preventDefault()

        try {
            const response = await authService.register({ firstName, lastName, email, password })

            navigate('/login')
        } catch (error) {
            console.error(error)
        }
    }
  return (
    <div>
        <h1>Register</h1>
        <form onSubmit={handleRegister}>

            <input type="text" name="f_name" id="f_name" value={firstName} onChange={(e) => setFirstName(e.target.value)}/>
            <input type="text" name="l_name" id="l_name" value={lastName} onChange={(e) => setLastName(e.target.value)}/>
            <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
            <button>Register</button>
        </form>

        <p>Already have an account? <Link to={'/login'} className='underline text-blue-500'>Login Here</Link></p>
    </div>
  )
}

export default Register