import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Post from './Post'
import NotFound from './NotFound'


function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={< Home posts = {posts}/>} />
                <Route path = "/post/:id" element = {< Post posts = {posts}/> } />
                <Route path = "*" element = {< NotFound />}/>
            </Routes>
        </>
    )
}

export default App
