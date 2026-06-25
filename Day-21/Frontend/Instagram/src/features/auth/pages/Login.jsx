import React, { useState } from 'react'
import '../style/login.scss'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'



const login = () => {
    const navigate = useNavigate() 
  const {user , loading , handleLogin} = useAuth()

  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
    if(loading){
    return <main><h1>Loading....</h1></main>
  }

 async function handeSubbmit(e){
    e.preventDefault()
   
    await handleLogin(username,password)
    
    navigate('/')

  }




  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form  onSubmit={handeSubbmit} >
                <input type="text" name='username' id='username' placeholder='username' 
                onInput={(e)=>{setusername(e.target.value)}}/>
                <input type="password" name='password' id='password' placeholder='password'
                onInput={(e)=>{setpassword(e.target.value)}}/>
                <button className='button primary-button' >Login</button>
            </form>
            <p>Don't have an account ? <Link to={"/register"} >Create account</Link></p>
        </div>
    </main>
  )
}

export default login
