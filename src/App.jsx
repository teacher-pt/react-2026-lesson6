import { Routes, Route } from 'react-router'
import './App.css'

import About from './pages/About'
import Home from './pages/Home'
import Posts from './pages/Posts'
import SinglePost from './pages/SinglePost'
import NotFound from './pages/NotFound'
import Navbar from './Navbar'
import PostNotFound from './pages/PostNotFound'

function App() {

  return (
    <>
      {/* תפריט קבוע בראש הדף */}
      <Navbar />

      {/* Routes - כאן יתחלף התוכן לפי טבלת הניתובים */}
      <Routes>
        <Route index element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='all-posts'>
          {/* /all-posts מביא את כותרות הפוסטים */}
          <Route index element={<Posts />} />
          {/* 123/all-posts מביא את פרטי הפוסט לפי הקוד */}
          <Route path=':id' element={<SinglePost />} />
        </Route>
        <Route path="postnotfound" element={<PostNotFound />} />
        <Route path='*' element={<NotFound />} />

      </Routes>
    </>
  )
}

export default App
