import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import 'quill/dist/quill.snow.css'
import { Toaster } from 'react-hot-toast'

import { useAppContext } from './context/AppContext'

import { Home, Blog, Layout,
  Addblog, Comments, Dashboard, Listblog, SuperAdminDashboard, AddAdmin,
  ListAdmin, Drafts, OverAllGraphs, AdminGraph, Trash, Profile
 } from './pages/index'
import Login from './components/Admin/Login'

const App = () => {

  const { token, role, theme  } = useAppContext()

  return (
    <div className={`min-h-screen bg-white text-gray-900 ${theme==='dark' ? 'dark:bg-gray-900 dark:text-white' : ''} transition-colors duration-300`}>
      <Toaster />
      <Routes>
        <Route path ='/' element={<Home/>} />
        <Route path ={`/blog/:category/:slug`} element={<Blog/>} />
        <Route path ='/admin' element={ (token && role=='Admin') ? <Layout/> : <Login/> } >
          <Route index element={<Dashboard/>} />
          <Route path='addblog' element={<Addblog/>} />
          <Route path='listblog' element={<Listblog/>} />
          <Route path='comments' element={<Comments/>} />
          <Route path="drafts" element={<Drafts />} />
          <Route path="trash" element={<Trash />} />
          <Route path="statistics" element={<AdminGraph />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path ='/superadmin' element={ (token && role=='superAdmin') ? <Layout/> : <Login/> } >
          <Route index element={<SuperAdminDashboard/>} />
          <Route path='addAdmin' element={<AddAdmin />} />
          <Route path='listAdmin' element={<ListAdmin />} />
          <Route path='comments' element={<Comments />} />
          <Route path='statistics' element={<OverAllGraphs />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App;