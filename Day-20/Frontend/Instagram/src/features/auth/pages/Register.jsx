import React from 'react'
import {Link} from 'react-router'
import { useState } from 'react'
import axios from 'axios'

const Register = () => {
  const [username, setusername] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");


  async function handleSubbmit(e){
     e.preventDefault();

     await axios.post("http://localhost:3000/api/auth/register",{
      username ,
      email ,
      password
     },{
      withCredentials : true 
     })
     .then(res=>{
    console.log(res.data);
     })
  }

  return (
   <main>
    <div className="form-container">
      <h1>Register</h1>
      <form  onSubmit={handleSubbmit}> 
        <input type="text" name='username' placeholder='Enter Username'
         onInput={(e)=>{setusername(e.target.value) }} />

        <input type="email" name='Email' placeholder='Enter Email'
         onInput={(e)=>{setemail(e.target.value) }}
         />
        <input type="password" name='username' placeholder='Enter Password'
         onInput={(e)=>{setpassword(e.target.value) }}
         />
        <button>Register User</button>
      </form>
      <p>Already have an Account? <Link  className='toggleAuth' to="/login">Login</Link></p>
    </div>
   </main>
  )
}

export default Register
