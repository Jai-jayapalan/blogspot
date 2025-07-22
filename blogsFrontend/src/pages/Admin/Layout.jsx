import React from 'react'
import { Outlet } from 'react-router-dom'

import { useAppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import Sidebar from '../../components/Admin/Sidebar'
import { Helmet } from 'react-helmet';



const Layout = () => {

  const { axios, setToken, navigate } = useAppContext()

  const logout = () => {
    localStorage.removeItem('token')
    axios.defaults.headers.common['Authorization'] = null
    setToken(null)
    navigate('/')
  }

  return (
    <>

    {<Helmet>
        <title>Customize Layout | Manage Blog Appearance & Structure </title>
        <meta name="description" content="Adjust your blog’s layout and design settings. Organize components, update themes, and control how your content appears to visitors." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />

    </Helmet> }

      <div className='flex items-center justify-between py-2 h-[70px] px-4 sm:px-12
       border-b border-gray-200'>
        <p onClick={() => navigate('/')} className='font-medium text-2xl'>Cospixare <br /> <span className='font-bold font-serif text-blue-600'>Technologies</span></p>
        {/* <img src={assets.logo} alt="" className='w-32 sm:w-40 cursor-pointer'
          onClick={() => navigate('/')} /> */}
        <button onClick={logout} className='text-sm px-8 py-2 bg-primary text-white
        rounded-full cursor-pointer'>Logout</button>
      </div>
      <div className='flex h-[calc(100hv-70px)]'>
        <Sidebar />
        <Outlet />
      </div>
    </>
  )
}

export default Layout