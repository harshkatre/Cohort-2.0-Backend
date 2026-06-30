import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './app.routes.jsx'
import { AuthProvider } from './features/auth/auth.context.jsx'
import { PostProvider } from './features/posts/post.context.jsx'
import { FollowProvider } from './features/follow/follow.context.jsx'
import "./shared/global.scss"


const App = () => {
  return (
    <AuthProvider>
      <PostProvider >
        <FollowProvider>
             <RouterProvider router={router} />
         </FollowProvider>
    </PostProvider>
    </AuthProvider>
  )
}

export default App
