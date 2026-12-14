import BlogPostDetail from './pages/BlogPostDetail.jsx'
import Nav from './components/Nav.jsx'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NieuwePost from './pages/NieuwePost.jsx'
import AllePosts from './pages/AllePosts.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
    return (
        <>
            <Nav />
            <Routes>
                <Route path="/posts/:id" element={<BlogPostDetail />} />
            <Route path="/" element={<Home />} />
            <Route path="/nieuwe-post" element={<NieuwePost />} />
            <Route path="/alle-posts" element={<AllePosts />} />
            <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

export default App