import React, { useState } from 'react'
import "../styles/form.scss"
import { Link } from 'react-router'
import axios from 'axios'

const Login = () => {

const [username, setusername] = useState("");
const [password, setpassword] = useState("");

async function handleSubbmit(e) {
  e.preventDefault()
  await axios.post("http://localhost:3000/api/auth/login",{
    username ,
    password
  },{
    withCredentials:true 
  })
  .then(res=>{
    console.log(res.data);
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
