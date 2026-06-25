import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {useAuth} from '../hooks/useAuth'


const Register = () => {
   const navigate = useNavigate()
  const [username, setusername] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
   
  const {loading,handleRegister} = useAuth()

async function handleSubmit(e){
    e.preventDefault()
    const uss = await handleRegister(username,email,password)
    console.log(uss)
    navigate("/")
  }

  if(loading){
    return <main><h1>Loading...</h1></main>
  }

  return (
    <main>
        <div className="form-container">
            <h1>Register</h1>
            <form  onSubmit={handleSubmit} >
                <input type="text" name='username' id='username' placeholder='username'
                onInput={(e)=>{setusername(e.target.value)}} />
                <input type="email" name='email' id='email' placeholder='email'
                onInput={(e)=>{setemail(e.target.value)}} />
                <input type="password" name='password' id='password' placeholder='password' 
                onInput={(e)=>{setpassword(e.target.value)}}/>
                <button className='button primary-button' >Register</button>
            </form>
             <p>Already have an account ? <Link to={"/login"} >login</Link></p>
        </div>
    </main>
  )
}

export default Register
