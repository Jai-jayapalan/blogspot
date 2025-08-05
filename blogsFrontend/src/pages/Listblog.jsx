import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Helmet } from 'react-helmet'
import { LuInbox } from "react-icons/lu"
import { useAppContext } from '@/context/AppContext'
import BlogTableitem from '@/components/Admin/BlogTableitem'
import DeleteBlog from '../components/Admin/DeleteBlog';

const Listblog = () => {
  const { axios, theme } = useAppContext()
  const [blogs, setBlogs] = useState([])
  const [blogToDelete, setBlogToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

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

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  const currentBlogs = blogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      <Helmet>
        <title>All Blog Posts | Browse Latest Articles & Insights</title>
        <meta name="description" content="View all published blogs in one place. Discover new articles, trending topics, and insightful stories from our blogging community." />
      </Helmet>

      <h1 className={`font-semibold bg-blue-500 inline-block px-4 py-2 text-white ${theme === 'dark' ? 'bg-gray-800 px-4 py-2 rounded-lg' : ''} rounded-xl mb-4`}>All Blogs</h1>

      <div className='bg-white w-full rounded-lg shadow font-bold font-sans'>
        <div className='overflow-x-auto min-h-[400px] overflow-y-auto'>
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
              currentBlogs.map((blog, index) => (
                <BlogTableitem
                  key={blog?._id || blog?.id}
                  blog={blog}
                  index={index + 1}
                  fetchBlogs={fetchBlogs}
                  setBlogToDelete={setBlogToDelete}
                />
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>
      <div className="flex justify-center mt-8 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-1 rounded-full border hover:cursor-pointer
              ${currentPage === i + 1 ? 'bg-primary text-white' : 'bg-white text-black'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {blogToDelete && (
        <DeleteBlog
          blogId={blogToDelete}
          onClose={() => setBlogToDelete(null)}
          onDeleteSuccess={async () => {
            setBlogToDelete(null);
            await fetchBlogs();
          }}
        />
      )}
    </div>
  )
};

export default Listblog;