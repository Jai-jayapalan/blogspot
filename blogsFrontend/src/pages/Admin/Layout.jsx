import React from 'react'
import { Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

import { useAppContext } from '@/context/AppContext'
import Sidebar from '@/components/Admin/Sidebar'
import SuperSideBar from '@/components/superAdmin/SuperSideBar'
import { Helmet } from 'react-helmet';
import ThemeToggleButton from '@/components/ThemeToggleButton'


const Layout = () => {

  const { axios, setToken, role, theme } = useAppContext()
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userData')
    localStorage.removeItem('userId')
    axios.defaults.headers.common['Authorization'] = null
    setToken(null)
    navigate('/')
  }

  return (
    <div className={`min-h-screen bg-white text-black ${ theme === 'dark' ? 'dark:bg-gray-900 dark:text-white' : '' }`}>
      {<Helmet>
        <title>Customize Layout | Manage Blog Appearance & Structure </title>
        <meta name="description" content="Adjust your blog’s layout and design settings. Organize components, update themes, and control how your content appears to visitors." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Helmet>}
      <div className={`flex flex-wrap items-center justify-between py-2 h-auto min-h-[60px] px-4 sm:px-6 md:px-10 border-b ${theme === 'dark'? 'dark:border-gray-400' : ''} border-gray-200 gap-2`}>
        <p onClick={() => navigate('/')} className='font-medium text-2xl cursor-pointer'>Cospixare <br /> <span className='font-bold font-serif text-blue-600 dark:text-blue-400'>Technologies</span></p>
        <div className='flex items-center gap-4'>
          <ThemeToggleButton />
          <button onClick={logout} className='text-sm px-6 py-2 bg-primary text-white rounded-full cursor-pointer'>Logout</button>
        </div>
      </div>
      <div className='flex flex-col md:flex-row min-h-[calc(100vh-70px)]'>
        { role === 'Admin' ? <Sidebar /> : <SuperSideBar /> }
        <div className={`flex-1 overflow-auto bg-gray-100 ${theme === 'dark' ? 'dark:bg-gray-800' : ''} px-4 sm:px-6 lg:px-8 py-4 transition-colors duration-300`}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout