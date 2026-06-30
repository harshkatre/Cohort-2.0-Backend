import { createContext, useState} from "react";

export const FollowContext = createContext()

export function FollowProvider({children}){
  const [users, setusers] = useState(null);
  const [following, setfollowing] = useState(null);    
  const [user, setuser] = useState(null);
  const [Followers, setFollowers] = useState(null);
 const [followperson, setfollowperson] = useState("");

  return(
    <FollowContext.Provider value={{users,following,setusers,setfollowing,user,setuser,Followers,setFollowers,followperson,setfollowperson}}>
        {children}
    </FollowContext.Provider>
  )
}