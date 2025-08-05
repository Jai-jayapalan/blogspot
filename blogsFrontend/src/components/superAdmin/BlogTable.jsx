import { useState } from 'react';
import { format } from 'date-fns';
import { IoEyeOutline } from "react-icons/io5";
import TransferDialog from './TransferDialog';

const BlogTable = ({ blogs, currentAdminEmail, refetchBlogs }) => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Make sure blogs is always an array
  const blogsArray = Array.isArray(blogs) ? blogs : [blogs];

  return (
    <div className='relative w-full max-w-full overflow-x-auto mt-4 bg-white shadow rounded-lg'>
      <table className="min-w-[600px] w-full text-left border-separate border-spacing-y-4 px-4 py-1">
        <thead className='text-xs text-gray-600 text-left uppercase'>
          <tr>
            <th scope='col' className='px-2 py-4'>Blog Title</th>
            <th scope='col' className='px-2 py-4 max-sm:hidden'>Category </th>
            <th scope='col' className='px-2 py-4 max-sm:hidden'>Date</th>
            <th scope='col' className='px-2 py-4 max-sm:hidden'>Views</th>
            <th scope='col' className='px-2 py-4'>Status</th>
            <th scope='col' className='px-2 py-4'>Actions</th>
          </tr>
        </thead>
        <tbody className='scroll-auto'>
          {blogsArray.map(blog => (
            <tr key={blog._id} className="border-y border-gray-300">
              <td className="px-2 py-4 w-60">{blog.title}</td>
              <td className="px-2 py-4 max-sm:hidden">{blog?.category}</td>
              <td className="px-2 py-4 max-sm:hidden">
                {format(new Date(blog.createdAt), 'PPP')}
              </td>
              <td className="px-2 py-4 max-sm:hidden flex items-center gap-2 mt-3">
                <IoEyeOutline /> {blog?.views}
              </td>
              <td className="p-4">
                <span
                  className={`text-sm font-semibold px-3 py-1 rounded-full ${
                    blog.isPublished ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {blog.isPublished ? 'Published' : 'Unpublished'}
                </span>
              </td>
              <td className="p-4 text-right">
                <button
                  onClick={() => setSelectedBlog(blog)}
                  className="px-2 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 hover:cursor-pointer"
                >
                  Transfer Blog
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Drawer */}
      {selectedBlog && (
        <TransferDialog
          fromEmail={currentAdminEmail}
          BlogId={selectedBlog?._id || selectedBlog?.id}
          onClose={() => setSelectedBlog(null)}
          onTransferSuccess={() => {
            refetchBlogs?.();
            setSelectedBlog(null);
          }}
        />
      )}
    </div>
  );
};

export default BlogTable;