import React from 'react'
import "../../features/posts/styles/nav.scss"
import {useNavigate} from 'react-router'

const Nav = () => {

 const Navigate = useNavigate()

  return (
    <nav className='nav-bar'>
       <p>Instagram</p>
       <div className="buttons">
       <button onClick={()=>{Navigate("/follow")}} className='button primary-button'>Follow</button>
       <button onClick={()=>{Navigate("/create-post")}} className='button primary-button'>new post</button>
       </div>
    </nav>
  ) 
}

export default Nav
