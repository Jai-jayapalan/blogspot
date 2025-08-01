import React, { useEffect, useState } from 'react'

import { useAppContext } from '@/context/AppContext'
import { assets } from '@/assets/assets'
import { Helmet } from 'react-helmet';
import LatestBlog from '@/components/LatestBlog';

import toast from 'react-hot-toast'

const SuperDashboard = () => {

  const { axios } = useAppContext()

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    unapprovedComments: 0,
    drafts: 0,
    recentBlogs: []
  })

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get('/api/v1/superadmin/getDashboard', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      console.log(data)
      data.success ? setDashboardData(data.data) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])
  const cardBoxStyle = 'flex items-center gap-4 bg-white p-4 rounded shadow cursor-pointer hover:scale-105 transition-all'

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      {
        <Helmet>
          <title> Super Admin Dashboard | Manage Blogs, Comments & Admin Easily</title>
          <meta name="description" content="Access your dashboard to manage blog posts, comments, and account settings. Track activity and control everything from one simple interface." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta charSet="utf-8" />
        </Helmet>
      }
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        <div className={cardBoxStyle}>
          <img src={assets.dashboard_icon_1} alt="dashboard-icon" className="w-10 h-10" />
          <div>
            <p className='text-lg sm:text-xl font-semibold text-gray-600'>
              {dashboardData.blogs}</p>
            <p className='text-sm text-gray-400'>Blogs</p>
          </div>
        </div>
        <div className={cardBoxStyle}>
          <img src={assets.dashboard_icon_2} alt="dashboard-icon" className="w-10 h-10" />
          <div>
            <p className='text-lg sm:text-xl font-semibold text-gray-600'>
              {dashboardData.comments}</p>
            <p className='text-sm text-gray-400'>Approved Comments</p>
          </div>
        </div>
        <div className={cardBoxStyle}>
          <img src={assets.dashboard_icon_2} alt="dashboard-icon" className="w-10 h-10" />
          <div>
            <p className='text-lg sm:text-xl font-semibold text-gray-600'>
              {dashboardData.comments}</p>
            <p className='text-sm text-gray-400'>UnApproved Comments</p>
          </div>
        </div>
        <div className={cardBoxStyle}>
          <img src={assets.dashboard_icon_3} alt="dashboard-icon" className="w-10 h-10" />
          <div>
            <p className='text-lg sm:text-xl font-semibold text-gray-600'>
              {dashboardData.drafts}</p>
            <p className='text-sm text-gray-400'>Drafts</p>
          </div>
        </div>
      </div>
      <div>
        <div className='flex items-center gap-3 m-4 mt-6 text-gray-600'>
          <img src={assets.dashboard_icon_4} alt="dashboard-icon" />
          <p>Latest Blogs</p>
        </div>
        <div className='relative w-full overflow-x-auto shadow rounded-lg bg-white'>
          <table className='min-w-[600px] w-full text-sm sm:text-base text-gray-500'>
            <thead className='text-xs text-gray-600 text-left uppercase'>
              <tr>
                <th scope='col' className='px-2 py-4 xl:px-6'>#</th>
                <th scope='col' className='px-2 py-4'>Blog Title</th>
                <th scope='col' className='px-2 py-4 max-sm:hidden'>Date </th>
                <th scope='col' className='px-2 py-4 max-sm:hidden'>Status</th>
                <th scope='col' className='px-2 py-4'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentBlogs.map((blog, index) => {
                return <LatestBlog key={blog._id} blog={blog}
                  index={index + 1} />
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SuperDashboard;