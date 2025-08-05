import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Helmet } from 'react-helmet'
import { useAppContext } from '../../context/AppContext'
import LatestBlog from '@/components/LatestBlog'
import { LuInbox } from 'react-icons/lu'
import { assets } from '../../assets/assets'

const Dashboard = () => {
  const { axios } = useAppContext()

  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: []
  })

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get('/api/v1/admin/dashboard')
      if(data.success) { 
        const { blogs, comments, drafts, recentBlogs } = data.data
        setDashboardData({
          blogs: blogs,
          comments: comments,
          drafts: drafts,
          recentBlogs: recentBlogs
        })
      } else { toast.error(data.message) }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  const cardStyle =
    'flex items-center gap-4 bg-white p-4 rounded shadow cursor-pointer hover:scale-105 transition-all min-w-[150px]'

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      <Helmet>
        <title>User Dashboard | Manage Blogs, Comments & Profile Easily</title>
        <meta
          name='description'
          content='Access your dashboard to manage blog posts, comments, and account settings. Track activity and control everything from one simple interface.'
        />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <meta charSet='utf-8' />
      </Helmet>

      {/* Stat Cards */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
        <div className={cardStyle}>
          <img src={assets.dashboard_icon_1} alt='blog icon' className='w-15 h-15' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashboardData.blogs}</p>
            <p className='text-gray-400 font-normal'>Blogs</p>
          </div>
        </div>

        <div className={cardStyle}>
          <img src={assets.dashboard_icon_2} alt='comments icon' className='w-15 h-15' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashboardData.comments}</p>
            <p className='text-gray-400 font-normal'>Comments</p>
          </div>
        </div>

        <div className={cardStyle}>
          <img src={assets.dashboard_icon_3} alt='drafts icon' className='w-15 h-15' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashboardData.drafts}</p>
            <p className='text-gray-400 font-normal'>Drafts</p>
          </div>
        </div>
      </div>

      {/* Latest Blogs */}
      <div className='w-full bg-white shadow rounded-lg p-4 mt-10 overflow-x-auto'>
        <div className='flex items-center gap-3 mb-4 text-gray-600'>
          <img src={assets.dashboard_icon_4} alt='' />
          <p className='text-lg font-semibold'>Latest Blogs</p>
        </div>

        <div className='relative w-full min-h-[300px]'>
          <table className='min-w-[600px] w-full text-sm text-gray-500'>
            <thead className='text-xs text-gray-600 text-left uppercase'>
              <tr>
                <th scope='col' className='px-2 py-4 xl:px-6'>
                  #
                </th>
                <th scope='col' className='px-2 py-4'>
                  Blog Title
                </th>
                <th scope='col' className='px-2 py-4'>
                  Author
                </th>
                <th scope='col' className='px-2 py-4 max-sm:hidden'>
                  Date
                </th>
                <th scope='col' className='px-2 py-4 max-sm:hidden'>
                  Views
                </th>
                <th scope='col' className='px-2 py-4 max-sm:hidden'>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentBlogs.length === 0 ? (
                <tr>
                  <td colSpan='5' className='text-center py-10 text-gray-400'>
                    <div className='flex flex-col items-center gap-2'>
                      <LuInbox className='text-4xl' />
                      <span>No blogs found</span>
                    </div>
                  </td>
                </tr>
              ) : (
                dashboardData.recentBlogs.map((blog, index) => (
                  <LatestBlog key={blog?._id || blog?.id} blog={blog} index={index + 1} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard;