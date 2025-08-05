import React from 'react'
import { assets } from '../../assets/assets'
import { NavLink } from 'react-router-dom'
import { useAppContext } from '@/context/AppContext'

const links = [
  { to: '/superAdmin', icon: assets.home_icon, label: 'Dashboard' },
  { to: '/superAdmin/addAdmin', icon: assets.add_icon, label: 'Add Admin' },
  { to: '/superAdmin/listAdmin', icon: assets.list_icon, label: 'List Admin' },
  { to: '/superAdmin/comments', icon: assets.comment_icon, label: 'All Comments' },
  { to: '/superAdmin/statistics', icon: assets.graph, label: 'Statistics' },
]

const SuperSideBar = () => {

  const { theme } = useAppContext()

  return (
    <div className={`hidden md:flex md:w-16 lg:w-64 flex-col bg-white ${theme === 'dark' ? 'dark:bg-gray-900 dark:text-white dark:border-none' : ''} text-black h-screen overflow-y-auto`}>
      <nav className="flex flex-col gap-1 py-4 px-2 w-full">
        {links.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            end
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-md transition-all 
               ${isActive ? `${theme === 'dark' ? 'bg-blue-500' : 'bg-blue-50'} border-r-4 border-primary dark:text-gray-900` : `${theme === 'dark' ? 'hover:bg-blue-500' : 'hover:bg-blue-50'}`}
               ${'justify-center lg:justify-start'}`
            }
          >
            <img
              src={icon}
              alt="icons"
              className="w-6 h-6 flex-shrink-0"
            />
            <span className={`hidden lg:inline-block text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              {label}
            </span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default SuperSideBar;