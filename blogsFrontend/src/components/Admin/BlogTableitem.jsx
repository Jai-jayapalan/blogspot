import React, { useState } from 'react';
import { IoEyeOutline } from "react-icons/io5";
import { assets } from '@/assets/assets';
import { useAppContext } from '@/context/AppContext';
import toast from 'react-hot-toast';
import Loader from '../Loader';

const BlogTableitem = ({ blog, fetchBlogs, index, setBlogToDelete }) => {
  const { axios } = useAppContext();
  const [isUpdating, setIsUpdating] = useState(false);

  const blogId = blog?.id || blog?._id

  const togglePublish = async () => {
    try {
      setIsUpdating(true)
      const { data } = await axios.put(`/api/v1/blog/toggle-publish/${blogId}`);
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs()
        setIsUpdating(false)
      } else {
        toast.error(data.message);
        setIsUpdating(false)
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const LoadingState = () => (
    <div className='animate-spin rounded-full h-5 w-5 border-4 border-t-white border-blue-700'></div>
  );

  return (
    <>
      <tr className="border-y border-gray-300 text-center">
        <th className="px-4 py-4 font-medium text-gray-700">{index}</th>
        <td className="px-4 py-4 text-gray-800">{blog.title}</td>
        <td className="px-4 py-4 max-sm:hidden">{new Date(blog.createdAt).toDateString()}</td>
        <td className="px-4 py-4 max-sm:hidden">
          <div className="flex items-center justify-center gap-1 text-gray-600">
            <IoEyeOutline /> {blog.views || 0}
          </div>
        </td>
        <td className="px-4 py-4 max-sm:hidden">
          <span className={blog.isPublished ? 'text-green-600' : 'text-orange-700'}>
            {blog.isPublished ? 'Published' : 'Unpublished'}
          </span>
        </td>
        <td className="px-4 py-4 text-xs flex gap-3 items-center justify-around">
          <button
            onClick={() => togglePublish(blog)}
            className="border border-gray-400 px-4 py-1 hover:cursor-pointer w-20 h-8 flex items-center justify-center rounded hover:bg-gray-100"
          >
            { isUpdating ? <LoadingState /> : (blog.isPublished ? 'Unpublish' : 'Publish') }
          </button>
          <img
            src={assets.cross_icon}
            className="w-6 h-6 hover:scale-110 transition-all cursor-pointer"
            alt="delete-blog"
            onClick={() => setBlogToDelete(blogId)}
          />
        </td>
      </tr>
    </>
  );
};

export default BlogTableitem;