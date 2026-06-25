import { useContext } from "react";
import { PostContext } from "../post.context";
import {getFeed} from "../services/post.api"

export const usePost = ()=>{
 const context = useContext(PostContext)
 
 const {loading,post,feed,setloading,setpost,setfeed} = context 

 const handleGetFeed = async ()=>{
    setloading(true)
   const data = await getFeed()
   setfeed(data.posts)
   setloading(false)
 }

 return {loading,feed,post,handleGetFeed}

}