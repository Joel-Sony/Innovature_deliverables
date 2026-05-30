import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import BlogList from './pages/BlogList'
import PostView from './pages/PostView'
import NotFound from './pages/NotFound'
import { useEffect, useState } from 'react'
import './index.css'

export default function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
    <div className="loading-screen">
      <div className="spinner"></div>
      <p>Loading posts...</p>
    </div>
  )
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<BlogList posts={posts} />}
        />

        <Route
          path="/post/:id"
          element={<PostView posts={posts} />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  )
}