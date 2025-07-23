import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Moment from 'moment'

import Navbar from '../components/Navbar'
import { assets } from '../assets/assets'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { Helmet } from 'react-helmet';

const Blog = () => {
  const { axios } = useAppContext()
  const { category, slug } = useParams();

  const [data, setData] = useState(null)
  const [comments, setComments] = useState([])

  const [blogId, setBlogId] = useState('');

  const [name, setName] = useState('')
  const [content, setContent] = useState('')

  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/blogBySlug/${category}/${slug}`)
      if(data.success) {
        setData(data.data)
        setBlogId(data?.data?._id)
      }  else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const fetchComments = async () => {
    if (!blogId) return toast.error("Blog ID missing")
    try {
      const { data } = await axios.get(`/api/v1/blog/getComments/${blogId}`)
      data.success ? setComments(data.data) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  const addComment = async (e) => {
    e.preventDefault();
    if (!blogId) return toast.error("Blog ID missing")
    try {
      const { data } = await axios.post(`/api/v1/blog/addComment`, { blog: blogId, name, content })
      data.success ? toast.success(data.message) : toast.error(data.message);
      if (data.success) {
        setName('');
        setContent('');
        fetchComments();
      }
    } catch (error) {
      toast.error(error.message || error?.response?.data?.message || "Failed to add comment")
    }
  }

  useEffect(() => {
    fetchBlogData();
  }, [category, slug]);

  useEffect(() => {
    if (blogId) {
      fetchComments();
    }
  }, [blogId]);

  if(!data) return <div>Loading...</div>

  return data ? (
    <div className='relative'>
      {<Helmet>
        <title>Read Blog Post | Explore Insights, Tips & Stories</title>
        <meta name="description" content="Dive into a detailed blog post packed with valuable content, insights, and ideas. Enjoy reading and join the conversation in comments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Helmet> }
      {/* <img src={assets.gradientBackground} alt="" className='absolute-top-50 -z-1 opacity-50' /> */}
      <Navbar />
      <div className='text-center mt-20 text-gray-600'>
        <p className='text-primary py-4 font-medium'>published on {Moment(data.createdAt).format('MMMM Do YYYY ')}</p>
        <h1 className='text-2xl sm:text-5xl font-semibold max-w-2xl mx-auto text-gray-800'>{data.title}</h1>
        <h2 className='my-5 max-w-lg truncate mx-auto'>{data.subTitle}</h2>
        <p className='inline-block py-1 px-4 rounded-full mb-6 border text-sm border-primary/35 bg-primary/5 font-medium text-primary'>Admin</p>

      </div>
      <div className='mx-5 max-w-5xl md:mx-auto my-10 mt-6'>
        <img src={data.image} alt="" className='rounded-3xl mb-5' />
        <div className='rich-text max-w-3xl mx-auto' dangerouslySetInnerHTML={{ __html: data.description }}></div>

        {/* comment section  */}
        <div className='mt-14 mb-10 max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Comments ({comments.length})</p>
          <div className='flex flex-col gap-4'>
            {comments.map((item, index) => (
              <div key={index} className='relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600'>
                <div className='flex items-center gap-2 mb-2'>
                  <img src={assets.user_icon} alt="" className='w-6' />
                  <p className='font-medium'>{item.name} </p>
                </div>
                <p className='text-sm max-w-md ml-8'>{item.content}</p>
                <div className='absolute right-4 bottom-3 flex items-center gap-2 text-xs'>{Moment(item.createdAt).fromNow()}</div>

              </div>
            ))}
          </div>
        </div>
        <div className='max-w-3xl mx-auto'>
          <p className='font-semibold mb-4'>Add your comment</p>
          <form onSubmit={addComment} className='flex flex-col items-start gap-4 max-w-lg'>

            <input onChange={(e) => setName(e.target.value)} value={name}
              type="text" placeholder='Name' required className='w-full p-2 border border-gray-300 rounded outline-none' />
            <textarea onChange={(e) => setContent(e.target.value)} value={content}
              placeholder='comment' className='w-full p-2 border border-gray-300 rounded outline-none h-48' required></textarea>
            <button type='submit' className='bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer'>Submit</button>

          </form>
        </div>
        {/* share the article to other social media  */}
        <div className='my-24 max-w-3xl mx-auto'>
          <p className='font-semibold my-4'>share this article on social media </p>
          <div className='flex'>
            <img className='hover:cursor-pointer' src={assets.facebook_icon} width={50} alt="" />
            <img className='hover:cursor-pointer' src={assets.twitter_icon} width={50} alt="" />
            <img className='hover:cursor-pointer' src={assets.googleplus_icon} width={50} alt="" />
          </div>
        </div>
      </div>

      <Footer />
    </div>

  ) : <Loader />
}

export default Blog