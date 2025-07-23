import React from 'react'
import { Route, Routes } from 'react-router-dom'
import 'quill/dist/quill.snow.css'
import { Toaster } from 'react-hot-toast'

import { useAppContext } from './context/AppContext'

import Home from './pages/Home'
import Blog from './pages/Blog'
import Layout from './pages/Admin/Layout'
import Dashboard from './pages/Admin/Dashboard'
import Addblog from './pages/Admin/Addblog'
import Listblog from './pages/Listblog'
import Comments from './pages/Admin/Comments'
import Login from './components/Admin/Login'


const App = () => {

  const { token } = useAppContext()

  return (
    <div>
      <Toaster />
      <Routes>
        <Route path ='/' element={<Home/>} />
        <Route path ='/blog/:id' element={<Blog/>} />
        <Route path ='/admin' element={ token ? <Layout/> :<Login/> } >
          <Route index element={<Dashboard/>} />
          <Route path='addblog' element={<Addblog/>} />
          <Route path='listblog' element={<Listblog/>} />
          <Route path='comments' element={<Comments/>} />
        </Route>
        <Route path='try' element={<Try/>}/>
      </Routes>
    </div>
  )
}

export default App