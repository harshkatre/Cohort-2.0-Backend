import React, { useRef, useState } from 'react'
import '../styles/create.post.scss'
import { usePost } from '../hooks/usePost';
import {useNavigate} from 'react-router'

const CreatePost = () => {
      
    const [caption, setCaption] = useState("");
    const postImageInputFieldRef = useRef(null);

    const {loading,handleCreatePost} = usePost()
    const Navigate = useNavigate()

async function handleSubbmit(e){
    e.preventDefault()
     const file = postImageInputFieldRef.current.files[0]
      await handleCreatePost(file,caption)
      Navigate("/")
    }

    if(loading){
        return <main><h1>Loading</h1></main>
    }

  return (
    <main>
        <div className="form-container">
            <h1>Create Post</h1>
            <form onSubmit={handleSubbmit} >
                 <label className='post-image-label' htmlFor="postImage">Select Image</label>
                <input ref={postImageInputFieldRef} hidden type="file" name='postImage' id='postImage' />
                <input type="text" name='caption' id='caption' value={caption} placeholder='Caption'
                 onChange={(e)=>{setCaption(e.target.value)}} />
                <button className='button primary-button'>Create Post</button>
            </form>
        </div>
    </main>
  )
}

export default CreatePost
