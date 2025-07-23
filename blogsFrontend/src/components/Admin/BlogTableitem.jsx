import React, { useEffect } from 'react'
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const BlogTableitem = ({ blog, fetchBlogs, index }) => {

  const delBlog  = blog._id

  const { axios } = useAppContext()

  const { title, createdAt } = blog;
  const BlogDate = new Date(createdAt)

  const deleteBlog = async () => {
    const confirm = window.confirm('Are you sure want to delete this blog')
    if(!confirm) return;

    try {
      const { data } = await axios.delete(`/api/v1/blog/del/${delBlog}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if(data.success) {
        toast.success(data.message)
        await fetchBlogs()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(data.message)
    }
  }

  const togglePublish = async () => {
    try {
      const { data } = await axios.put(`/api/v1/blog/toggle-publish/${delBlog}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if(data.success) {
          toast.success(data.message)
          await fetchBlogs()
        } else {
          toast.error(data.message)
        }
    }
    catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <tr className='border-y border-gray-300'>
      <th className='px-2 py-4 '>{index}</th>
      <td className='px-2 py-4'>{title}</td>
      <td className='px-2 py-4 max-sm:hidden'>{BlogDate.toDateString()}</td>
      <td className='px-2 py-4 max-sm:hidden'>
        <p className={`${blog.isPublished ? "text-green-600" : "text-orange-700"}`}>
          {blog.isPublished ? 'Published' : 'Unpublished'}</p>
      </td>
      <td className='px-2 py-4 flex text-xs gap-3'>
        <button onClick={togglePublish} className='border px-2 py-0.5 mt-1 rounded cursor-pointer'>
          {blog.isPublished ? 'unpublished' : 'Published'}</button>
        <img src={assets.cross_icon} className='w-8 hover:scale-110 transition-all
          cursor-pointer' alt="delete-blog" onClick={deleteBlog} />
      </td>
    </tr>
  )
}

export default BlogTableitem