import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:3000/api/post" ,
    withCredentials : true
})

export async function getFeed() {
    const response =  await api.get("/feed")
    return response.data
}

export async function createPost(file,caption) {
  const formData = new FormData()

   formData.append("img",file)
   formData.append('caption',caption)

   const response = await api.post("",formData)
    return response.data
}

export async function getLike(postId){
    const response = await api.post("/like/"+postId)
    return response.data 
}