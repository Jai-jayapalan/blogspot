import React from 'react'
import { IoEyeOutline } from "react-icons/io5";

const LatestBlog = ({ blog, index }) => {
  const { title, createdAt, views, isPublished } = blog;
  const BlogDate = new Date(createdAt);

  return (
    <>
      <tr className="border-y border-gray-300 text-sm sm:text-base">
        {/* Index */}
        <th className="px-2 py-4 text-center">{index}</th>

        {/* Title */}
        <td className="px-2 py-4 break-words max-w-xs">{title}</td>

        {/* Date (hidden on small) */}
        <td className="px-2 py-4 max-md:hidden">{BlogDate.toDateString()}</td>

        {/* Views (hidden on small) */}
        <td className="px-2 py-4 max-md:hidden">
          <div className="flex items-center gap-2">
            <IoEyeOutline className="text-gray-500" /> {views}
          </div>
        </td>

        {/* Status (always visible, responsive color + wrap) */}
        <td className="px-2 py-4 text-sm">
          <span
            className={`inline-block px-2 py-1 rounded-full text-xs font-medium 
              ${isPublished ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-700'}`}
          >
            {isPublished ? 'Published' : 'Unpublished'}
          </span>
        </td>
      </tr>
    </>
  );
};

export default LatestBlog;