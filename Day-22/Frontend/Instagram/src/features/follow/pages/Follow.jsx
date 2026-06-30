import React, { useEffect } from 'react'
import { useFollow } from '../hooks/useFollow'
import "../styles/follow.scss"



const follow = () => {
    const{users,following,user,Followers,handleAllUsers,handleUser,handleFollows,handleFollowers,handlefollow,handleunfollow,handleRemove} = useFollow()
 
    useEffect(() => {
       handleUser()  
       handleAllUsers()
       handleFollows()  
       handleFollowers()
       
    }, []);

    if(!user || !users || !following ){
        return <div className="followpage"> <h1>loading...</h1> </div>
    }
      if(!Followers){
        return <div className="followpage"> <h1>loading...</h1> </div>
    }

   
   const changeButton = (e)=>{
      e.target.innerHTML = e.target.innerHTML=="Follow"?"Following":"Follow" ;
   }
   const flw = async (name)=>{
      await handlefollow(name)  
   } 

   const unflw = async (name)=>{
      await handleunfollow(name)
   }

   const remuser = async (name)=>{
      await handleRemove(name)
   }


  return (
     <div className="followpage"> 
   <div className='follow-struture'>
      <header>
        <div className="img-name">
            <img src={user.profileImage} alt="" />
              <h2>{user.username}</h2>
        </div>
      </header>


       <div className="All-users">
      <footer>
         <h1>Users</h1>
        <div className="users">
           {users.map((user)=>{
            return  <div className="user">
                <div className="img-username">
                 <img src={user.profileImage} alt="" />
                 <p>{user.username}</p>
                </div>
            <button className='follow' onClick={()=>{flw(user.username)}} >Follow</button>
        </div>
           })}
 


        </div>
      </footer>
</div>


      <div className="Followings">
      <footer>
         <h1>Followings</h1>
        <div className="All-Follows">
           {following.map((user)=>{
            return  <div className="user">
                <div className="img-username">
                 <img src={user.profileImage} alt="" />
                 <p>{user.username}</p>
                </div>
            <button className='follow' onClick={()=>{unflw(user.username)}}>{user.status}</button>
        </div>
           })}
        </div>
      </footer>
      </div>



     <div className="Followers">
      <footer>
         <h1>Followers</h1>
        <div className="All-Followers">
           {Followers.map((user)=>{
            return  <div className="user">
                <div className="img-username">
                 <img src={user.profileImage} alt="" />
                 <p>{user.username}</p>
                </div>
            <button className='follow' onClick={()=>{remuser(user.username)}} >Accepted</button>
        </div>
           })}
        </div>
      </footer>
      </div>



    </div>
   </div>
  )
}

export default follow
