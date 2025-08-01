import React, { useState } from 'react';
import { IoEyeOutline } from "react-icons/io5";
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import DeleteBlog from './DeleteBlog';

const BlogTableitem = ({ blog, fetchBlogs, index }) => {
  const { axios } = useAppContext();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { title, createdAt, views, _id: blogId } = blog;
  const BlogDate = new Date(createdAt);

  const togglePublish = async () => {
    try {
      const { data } = await axios.put(`/api/v1/blog/toggle-publish/${blogId}`);
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <>
      <tr className="border-y border-gray-300">
        <th className="px-2 py-4">{index}</th>
        <td className="px-2 py-4">{title}</td>
        <td className="px-2 py-4 max-sm:hidden">{BlogDate.toDateString()}</td>
        <td className="px-2 py-4 max-sm:hidden flex gap-2 items-center">
          <IoEyeOutline /> {views}
        </td>
        <td className="px-2 py-4 max-sm:hidden">
          <p className={`${blog.isPublished ? 'text-green-600' : 'text-orange-700'}`}>
            {blog.isPublished ? 'Published' : 'Unpublished'}
          </p>
        </td>
        <td className="px-2 py-4 flex text-xs gap-3">
          <button
            onClick={togglePublish}
            className="border px-2 py-0.5 mt-1 rounded cursor-pointer"
          >
            {blog.isPublished ? 'Unpublish' : 'Publish'}
          </button>
          <img
            src={assets.cross_icon}
            className="w-8 hover:scale-110 transition-all cursor-pointer"
            alt="delete-blog"
            onClick={() => setIsDeleteOpen(true)}
          />
        </td>
      </tr>

      {/* Modal outside the <tr> to avoid hydration/HTML errors */}
      {isDeleteOpen && (
        <DeleteBlog
          blogId={blogId}
          onClose={() => setIsDeleteOpen(false)}
          onDeleteSuccess={async () => {
            setIsDeleteOpen(false);
            await fetchBlogs();
          }}
        />
      )}
    </>
  );
};

export default BlogTableitem;