import {createBrowserRouter} from 'react-router-dom'
import Login from './features/auth/pages/Login.jsx'
import Register from './features/auth/pages/Register.jsx'
import Feed from './features/posts/pages/Feed.jsx'
import CreatePost from './features/posts/pages/Create.Post.jsx'
import Follow from './features/follow/pages/Follow.jsx'

export const router = createBrowserRouter([
    {
        path : "/login" ,
        element : <Login/>
    } ,
    {
        path : "/register" ,
        element : <Register/>
    },
    {
        path : "/" ,
        element : <Feed/>
    },
    {
        path : "/create-post",
        element : <CreatePost/>
    },
    {
        path :"/follow" ,
        element : <Follow/>
    }
   
])