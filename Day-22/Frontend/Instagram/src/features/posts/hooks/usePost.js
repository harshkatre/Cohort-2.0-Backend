import { useContext, useEffect } from "react";
import { PostContext } from "../post.context";
import {createPost, getFeed ,getLike} from "../services/post.api" ;


export const usePost = ()=>{
 const context = useContext(PostContext)
 
 const {loading,post,feed,setloading,setpost,setfeed} = context 

 const handleGetFeed = async ()=>{
    setloading(true)
   const data = await getFeed()
   setfeed(data.posts.reverse())
   setloading(false)
 }

 const handleCreatePost = async (imageFile,caption)=>{
   setloading(true)
   const data = await createPost(imageFile,caption)
   setfeed([data.post,...feed])
   setloading(false)
 }

const handleLike = async (postId)=>{
 const data =  await getLike(postId)
 setfeed((prev)=>
  prev.map((post)=>{
    if(post._id!==postId){
      return post 
    }
     return {
      ...post,
      isLiked: !post.isLiked
    }
  })
 )

 return data ;
}


 return {loading,feed,post,handleGetFeed,handleCreatePost,handleLike}

}