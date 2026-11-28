import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:3000/api/user" ,
    withCredentials :true
})

const getme = axios.create({
    baseURL : "http://localhost:3000/api/auth" ,
    withCredentials : true
})
 
const follow = axios.create({
    baseURL : "http://localhost:3000/api/user",
    withCredentials : true
})

// Functions
export async function getMe(){
    const response = await getme.get("/get-me") 
    return response.data
}


export async function getAllUsers(){
    const response = await api.get("/all/users") 
   return response.data ;
}

export async function getAllFollowing(){
    const response = await api.get("/all/following") 
   return response.data
}

export async function getAllFollower(){
    const response = await api.get("/all/follower") 
    return response.data
}


export async function getfollow(name){
   const response = await follow.post("/follow/"+name)
   return response.data
}



export async function getunfollow(name) {
     const response = await follow.post("/unfollow/"+name)
    return response.data
}


export async function getremovefollower(name) {
     const response = await follow.post("/remove/"+name)
    return response.data
}