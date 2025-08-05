import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '@/context/AppContext';
import Moment from 'moment';

const RelatedBlogs = ({ category, title }) => {
  const { blogs, theme } = useAppContext();

  const filteredBlogs = () => {
    if (!category) return [];
    return blogs.filter(
      (blog) =>
        blog.category.toLowerCase() === category.toLowerCase() &&
        blog.title.toLowerCase() !== title.toLowerCase()
    );
  };

  const related = filteredBlogs();

  if (related.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className={`text-xl font-semibold mb-6 text-gray-800 ${theme==='dark' ? 'text-gray-300 dark:text-gray-300' : ''} text-center lg:text-left`}>
        Related Articles
      </h2>

      {/* Grid: 1 column on mobile, 2 columns on sm, stacked rows on lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-3 gap-6">
        {related.slice(0, 3).map((item, idx) => (
          <Link
            to={`/blog/${item.category}/${item.slug}`}
            key={idx}
            className="border border-gray-200 flex rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 bg-white"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-35 object-fill h-full"
            />
            <div className="p-4 border-l-2 border-black px-4 py-2">
              <h3 className="text-base font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {item.subTitle}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                {Moment(item.createdAt).format('MMMM D, YYYY')}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedBlogs;