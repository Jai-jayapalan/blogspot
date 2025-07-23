import React, { useEffect, useState } from 'react'

import { useAppContext } from '../context/AppContext';
import BlogTableitem from '../components/Admin/BlogTableitem';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet';

const Listblog = () => {

  const { axios } = useAppContext()
  const [blogs,setBlogs]=useState([]);

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/v1/admin/blogs', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      data.success ? setBlogs(data.data) : toast.error(data.message)
    } catch (error) {
      toast.error(data.message)
    }
  }

  useEffect(()=>{
    fetchBlogs()
  },[])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50 h-[80vh]'>
      {<Helmet>
            <title>All Blog Posts | Browse Latest Articles & Insights</title>
            <meta name="description" content="View all published blogs in one place. Discover new articles, trending topics, and insightful stories from our blogging community." />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta charSet="utf-8" />
      </Helmet>}
      <h1>All blogs </h1>
      <div className='relative h-4/5 mt-4 max-w-4xl overflow-x-auto shadow rounded-lg
          scrollbar-hide bg-white'>
            <table className='w-full text-sm text-gray-500'>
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
                {blogs.map((blog,index)=>{
                  return <BlogTableitem key={blog._id} blog={blog}
                  fetchBlogs={fetchBlogs} index={index +1}/>
                })}
               </tbody>
            </table>
          </div>
    </div>
  )
}

export default Listblog