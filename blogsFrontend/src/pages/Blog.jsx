import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Moment from 'moment';
import { Helmet } from 'react-helmet';
import toast from 'react-hot-toast';

import Navbar from '@/components/Navbar';
import { assets } from '@/assets/assets';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import { useAppContext } from '@/context/AppContext';
import BlogFaqs from '@/components/BlogFaqs';
import RelatedBlogs from '@/components/RelatedBlogs';

import '../theme.css';

const Blog = () => {
  const { axios, theme } = useAppContext();
  const { category, slug } = useParams();

  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [blogId, setBlogId] = useState('');
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [openIndex, setOpenIndex] = useState(null);
  const [authorName, setAuthorName] = useState('')

  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/blogBySlug/${category}/${slug}`);
      if (data.success) {
        setData(data.data);
        setBlogId(data.data._id);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchAdminData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/getAuthorName/${blogId}`)
      if(data.success) {
        setAuthorName(data.data)
      } else {
        setAuthorName('Admin')
      }
    } catch (error) {
      toast.error(data.message)
    }
  }

  const fetchComments = async () => {
    if (!blogId) return toast.error("Blog ID missing");
    try {
      const { data } = await axios.get(`/api/v1/blog/getComments/${blogId}`);
      data.success ? setComments(data.data) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!blogId) return toast.error("Blog ID missing");
    try {
      const { data } = await axios.post(`/api/v1/blog/addComment`, { blog: blogId, name, content });
      if (data.success) {
        toast.success(data.message);
        setName('');
        setContent('');
        fetchComments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || error?.response?.data?.message || "Failed to add comment");
    }
  };

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    fetchBlogData();
  }, [category, slug]);

  useEffect(() => {
    if (blogId) fetchComments();
    if (blogId) fetchAdminData();
  }, [blogId]);

  // useEffect(() => {
  //   const preventActions = (e) => {
  //     const key = e.key.toLowerCase();
  //     if (key === 'printscreen') {
  //       navigator.clipboard.writeText('Screenshot blocked!');
  //       document.body.style.filter = 'blur(8px)';
  //       setTimeout(() => {
  //         document.body.style.filter = 'none';
  //       }, 1000);
  //       toast.error("Screenshot is blocked");
  //       e.preventDefault();
  //     }
  //     if (
  //       (e.ctrlKey && ['c', 'v', 'u', 'x', 'p'].includes(key)) ||
  //       e.key === 'F12' ||
  //       (e.ctrlKey && e.shiftKey && ['i', 'j'].includes(key))
  //     ) {
  //       e.preventDefault();
  //       toast.error("Action not allowed");
  //     }
  //   };

  //   const disableRightClick = (e) => {
  //     e.preventDefault();
  //     toast.error("Right click disabled");
  //   };

  //   const handleVisibilityChange = () => {
  //     if (document.hidden) {
  //       document.title = "Recording blocked!";
  //     } else {
  //       document.title = data?.title || "Blog";
  //     }
  //   };

  //   const blockPrint = () => {
  //     toast.error("Printing is disabled");
  //     return false;
  //   };

  //   window.addEventListener('keydown', preventActions);
  //   document.addEventListener('contextmenu', disableRightClick);
  //   document.addEventListener('visibilitychange', handleVisibilityChange);
  //   window.onbeforeprint = blockPrint;

  //   return () => {
  //     window.removeEventListener('keydown', preventActions);
  //     document.removeEventListener('contextmenu', disableRightClick);
  //     document.removeEventListener('visibilitychange', handleVisibilityChange);
  //     window.onbeforeprint = null;
  //   };
  // }, [data]);

  if (!data) return <Loader />;

  return (
    <div className={`relative select-none`} style={{ userSelect: 'none' }}>
      <Helmet>
        <title>{data.title} | Blog</title>
        <meta name="description" content={data.subTitle} />
      </Helmet>

      <Navbar />
      {/* Blog Header */}
      <div className="w-full max-h-[480px] overflow-hidden">
        <img
          src={data.image}
          alt={data.imageAlt || ''}
          className="w-full object-fill h-full"
        />
      </div>
      <div className='text-center mt-20 text-gray-600'>
        <p className='text-primary py-4 font-medium'>
          published on {Moment(data.createdAt).format('MMMM Do YYYY')}
        </p>
        <h1 className={`text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800 ${theme === 'dark' ? 'dark:text-white' : ''}`}>{data.title}</h1>
        <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
        <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary'>Posted by {authorName || 'Admin'}</p>
      </div>

      {/* Title, Subtitle, Meta */}
      <div className="max-w-4xl mx-auto px-4 mt-10 text-center">
        <h1 className={`text-3xl md:text-5xl font-bold text-gray-800 ${theme === 'dark' ? 'dark:text-white' : ''}`}>{data.title}</h1>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">{data.subTitle}</p>
        <div className="text-sm text-gray-600 mt-4 flex justify-center gap-4 flex-wrap">
          <span>Published on {Moment(data.createdAt).format("MMMM D, YYYY")}</span>
          <span>•</span>
          <span>{Math.ceil(data.description?.length / 800)} min read</span>
          <span>•</span>
          <span>👁️ {data.views || 0} views</span>
        </div>
      </div>
      {/* Content & Sidebar */}
      <div className="max-w-6xl mx-auto px-4 my-12 flex flex-col lg:flex-row gap-8">
        {/* Blog Content */}
        <div className="w-full lg:w-2/3">
          {/* Content HTML */}
          <div className="rich-text" dangerouslySetInnerHTML={{ __html: data.description }} />

          {/* FAQs */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
            <BlogFaqs faqs={data.faqs} openIndex={openIndex} toggleAnswer={toggleAnswer} />
          </div>

          {/* Comments */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">Comments ({comments.length})</h2>
            {comments.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 p-4 mb-4 rounded relative text-sm text-gray-700"
              >
                <div className="flex items-center gap-2 mb-1">
                  <img src={assets.user_icon} alt="user" className="w-6 h-6" />
                  <p className="font-medium">{item.name}</p>
                </div>
                <p className="ml-8">{item.content}</p>
                <div className="absolute right-4 bottom-2 text-xs text-gray-400">
                  {Moment(item.createdAt).fromNow()}
                </div>
              </div>
            ))}

            {/* Comment Form */}
            <form onSubmit={addComment} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-2 border border-gray-300 rounded"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="p-2 border border-gray-300 rounded"
                  required
                />
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your comment..."
                className="w-full p-2 border border-gray-300 rounded h-36"
                required
              />
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90"
              >
                Post Comment
              </button>
            </form>
          </div>
        </div>

        {/* Related Blogs */}
        <div className="w-full lg:w-1/3">
          <RelatedBlogs category={data.category} title={data.title} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;