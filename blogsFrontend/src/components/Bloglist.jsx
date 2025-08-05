import React, { useState, useEffect } from 'react'
import { motion } from "motion/react"

import { blogCategories } from '../assets/assets'
import BlogCard from './BlogCard'
import { useAppContext } from '../context/AppContext'

const Bloglist = () => {

  const [menu, setMenu] = useState("All")
  const { blogs, input } = useAppContext()
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 8;

  const filteredBlogs = () => {
    if(input === '') { return blogs }

    return blogs.filter((blog) => blog.title.toLowerCase().includes(input.
      toLowerCase()) || blog.category.toLowerCase().includes(input.toLowerCase()))
  }

  const categoryFilteredBlogs = filteredBlogs().filter((blog) =>
    menu === "All" ? true : blog.category === menu
  );

  const totalPages = Math.ceil(categoryFilteredBlogs.length / blogsPerPage);
  const currentBlogs = categoryFilteredBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [menu, input]);

  return (
    <div>
      <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
        {blogCategories.map((item) => (
          <div key={item} className='relative'>
            <button
              onClick={() => setMenu(item)}
              className={`relative z-10 px-4 py-1 rounded-full font-medium transition cursor-pointer
                ${menu === item ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              {item}
              {menu === item && (
                <motion.div
                  layoutId='underline'
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className='absolute inset-0 rounded-full bg-primary -z-10'
                />
              )}
            </button>
          </div>
        ))}
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4
        gap-8 mb-24 mx-8 sm:mx-16 xl:mx-40'>
        {currentBlogs.map((blog) => (
          <BlogCard key={blog?._id || blog?.id} blog={blog} />
        ))}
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
    </div>
  )
}

export default Bloglist;