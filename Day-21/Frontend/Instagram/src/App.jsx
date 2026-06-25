import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './app.routes.jsx'
import { AuthProvider } from './features/auth/auth.context.jsx'
import { PostProvider } from './features/posts/post.context.jsx'
import "./shared/global.scss"


const App = () => {
  return (
    <AuthProvider>
      <PostProvider >
    <RouterProvider router={router} />
    </PostProvider>
    </AuthProvider>
  )
}

export default App
