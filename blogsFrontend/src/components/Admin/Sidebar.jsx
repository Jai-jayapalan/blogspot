import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { useAppContext } from '@/context/AppContext'

const links = [
  { to: '/admin', icon: assets.home_icon, label: 'Dashboard' },
  { to: '/admin/addblog', icon: assets.add_icon, label: 'Add Blog' },
  { to: '/admin/listblog', icon: assets.list_icon, label: 'List Blog' },
  { to: '/admin/comments', icon: assets.comment_icon, label: 'Comments' },
  { to: '/admin/drafts', icon: assets.draft, label: 'Drafts' },
  { to: '/admin/trash', icon: assets.trash, label: 'Trash' },
  { to: '/admin/statistics', icon: assets.graph, label: 'Statistics' },
  { to: '/admin/profile', icon: assets.userProfile, label: 'Profile' },
]

const Sidebar = () => {

  const { theme } = useAppContext()

  return (
    <div className={`hidden md:flex md:w-16 lg:w-64 flex-col bg-white text-black ${theme === 'dark' ? 'dark:bg-gray-900 dark:border-none' : ''} border-r border-gray-200 h-screen overflow-y-auto`}>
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
            <img src={icon} alt="icon" className="w-6 h-6 flex-shrink-0" />
            <span className={`hidden lg:inline-block text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              {label}
            </span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar;