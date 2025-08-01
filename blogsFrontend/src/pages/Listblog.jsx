import React, { useEffect, useState } from 'react'
import { LuInbox } from "react-icons/lu"
import { useAppContext } from '../context/AppContext'
import BlogTableitem from '../components/Admin/BlogTableitem'
import toast from 'react-hot-toast'
import { Helmet } from 'react-helmet'

const Listblog = () => {
  const { axios } = useAppContext()
  const [blogs, setBlogs] = useState([])

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/v1/admin/blogs')
      data.success ? setBlogs(data.data) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message || error)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      <Helmet>
        <title>All Blog Posts | Browse Latest Articles & Insights</title>
        <meta name="description" content="View all published blogs in one place. Discover new articles, trending topics, and insightful stories from our blogging community." />
      </Helmet>

      <h1 className='text-xl md:text-2xl font-semibold text-gray-800 mb-4'>All Blogs</h1>

      <div className='bg-white w-full rounded-lg shadow overflow-x-auto'>
        <table className='min-w-[600px] w-full text-sm text-gray-500'>
          <thead className='text-xs text-gray-600 uppercase'>
            <tr>
              <th className='px-4 py-3'>#</th>
              <th className='px-4 py-3'>Blog Title</th>
              <th className='px-4 py-3 max-sm:hidden'>Date</th>
              <th className='px-4 py-3 max-sm:hidden'>Views</th>
              <th className='px-4 py-3 max-sm:hidden'>Status</th>
              <th className='px-4 py-3'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-10 text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <LuInbox className="text-4xl" />
                    <span>No blogs found</span>
                  </div>
                </td>
              </tr>
            ) : (
              blogs.map((blog, index) => (
                <BlogTableitem
                  key={blog._id}
                  blog={blog}
                  index={index + 1}
                  fetchBlogs={fetchBlogs}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Listblog;