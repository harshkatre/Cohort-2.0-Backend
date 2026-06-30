import { useContext ,useEffect } from "react";
import { FollowContext } from "../follow.context";
import { getAllUsers ,getAllFollowing, getAllFollower ,getMe,getfollow,getunfollow,getremovefollower} from "../services/follow.api";

export const useFollow = ()=>{
  const context = useContext(FollowContext)

  const{users,following,setusers,setfollowing,user,setuser,Followers,setFollowers,followperson,setfollowperson} = context

//   Set All Users
  const handleAllUsers = async ()=>{
    const data = await getAllUsers()
    setusers(data.Users)
  }


//   Set login User
  const handleUser = async ()=>{
    const data = await getMe()
     setuser(data.user)
  }



  // Set All Following Users
  const handleFollows = async ()=>{
    const data = await getAllFollowing()
    setfollowing(data.following)
  }


  //Set All Followers Users
  const handleFollowers = async ()=>{
    const data = await getAllFollower()
    setFollowers(data.following)
  }


  // Set Follow Request 
  const handlefollow = async (name)=>{
    const data = await getfollow(name)
    setfollowperson(data.followRecord)
    await handleFollows()
    return data.followRecord 
  }

  

  // Get Unfollow 
  const handleunfollow = async (name)=>{
     const data = await getunfollow(name)
    await handleFollows()
  }



  // Get remove Follower 
  const handleRemove = async (name)=>{
     const data = await getremovefollower(name)
     await handleFollowers()
  }

  return {users,following,user,Followers,handleAllUsers,handleUser,handleFollows,handleFollowers,handlefollow,handleunfollow,handleRemove}
    
}

