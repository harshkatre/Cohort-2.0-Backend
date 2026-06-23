import React, { useState } from 'react'
import "../styles/form.scss"
import { Link, useNavigate} from 'react-router'
import {useAuth} from '../hooks/useAuth'



const Login = () => {

const [username, setusername] = useState("");
const [password, setpassword] = useState("");

const {handleLogin,loading} = useAuth() 
const navigate = useNavigate() 

if(loading){
  return <h1>Loading....</h1>
}

async function handleSubbmit(e) {
  e.preventDefault()
   handleLogin(username,password)
  .then(res=>{
    console.log(res);
    navigate("/")
  })
}

  return (
   <main>
    <div className='form-container'> 
    <h1>Login</h1> 
    <form onSubmit={handleSubbmit} >

      <input type="text" name='username' placeholder='Enter Username'
      onInput={e=>{setusername(e.target.value)}} />

      <input type="password" name='password' placeholder='Enter password'
      onInput={e=>{setpassword(e.target.value)}} />

    <button>Login</button>
    </form>
      <p>Already have an Account? <Link className='toggleAuth' to="/Register">Login</Link></p>
    </div>
   </main>
  )
}

export default Login
