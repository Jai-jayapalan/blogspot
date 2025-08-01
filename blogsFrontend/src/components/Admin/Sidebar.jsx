import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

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
  return (
    <div className="hidden md:flex md:w-16 lg:w-64 flex-col bg-white dark:bg-gray-900 text-black dark:text-white border-r border-gray-200 h-screen overflow-y-auto">
      <nav className="flex flex-col gap-1 py-4 px-2 w-full">
        {links.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            end
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-3 rounded-md transition-all
               ${isActive ? 'bg-blue-100 border-r-4 border-primary' : 'hover:bg-blue-50'}
               ${'justify-center lg:justify-start'}`
            }
          >
            <img src={icon} alt="" className="w-6 h-6 flex-shrink-0" />
            <span className="hidden lg:inline-block text-sm text-gray-700">
              {label}
            </span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar