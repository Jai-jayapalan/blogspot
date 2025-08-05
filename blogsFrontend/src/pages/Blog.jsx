import React, { useEffect, useMemo, useState } from 'react';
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
import { blockUserActions } from '@/utils/preventAction';

import '../theme.css';

const Blog = () => {
  const { axios, theme } = useAppContext();
  const { category, slug } = useParams();

  const [data, setData] = useState(null);
  const [faq, setFaq] = useState([]);
  const [comments, setComments] = useState([]);
  const [blogId, setBlogId] = useState('');
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [email, setEmail] = useState('');
  const [openIndex, setOpenIndex] = useState(null);
  const [authorName, setAuthorName] = useState('')

  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/blogBySlug/${category}/${slug}`);
      if (data.success) {
        setData(data.data);
        setBlogId(data.data?._id || data.data?.id);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchFaqData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/getFaq/${blogId}`);
      if (data.success) {
        setFaq(data.data);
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
        setEmail('')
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
    if (blogId) fetchFaqData();
  }, [blogId]);

  useMemo(() => {
    const cleanup = blockUserActions(data?.title);
    return cleanup;
  }, [data])

  if (!data) return <Loader />;

  return (
    <div className={`relative select-none`} style={{ userSelect: 'none' }}>
      <Helmet>
        <title>{data.slug}-Blog</title>
        <meta name="description" content={data.subTitle} />
      </Helmet>

      <Navbar />
      {/* Blog Header */}
      <div className="w-full max-h-[480px] overflow-hidden">
        <img
          src={data.image}
          alt={data.imageAlt || 'hero-image'}
          className="w-full object-fill h-full"
        />
      </div>
      <div className='text-center mt-20 text-gray-600'>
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
                  value={email}
                  className="p-2 border border-gray-300 rounded"
                  onChange={(e) => setEmail(e.target.value)}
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
                className="bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90 cursor-pointer"
              >
                Post Comment
              </button>
            </form>
          </div>
          {/* FAQs */}
          <div className="mt-12">
            <BlogFaqs faqs={faq} openIndex={openIndex} toggleAnswer={toggleAnswer} theme={theme} />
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