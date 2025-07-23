import React, { useEffect, useRef, useState } from 'react'
import Quill from 'quill';

import { useAppContext } from '../../context/AppContext'
import { assets, blogCategories } from '../../assets/assets'
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet';
import {parse} from 'marked'

const Addblog = () => {

  const {axios} = useAppContext()
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const editorRef =useRef(null)
  const quillRef =useRef(null)

  const [image,setImage]=useState(false);
  const [title,setTitle]=useState('');
  const [subtitle,setSubtitle]=useState('');
  const [category,setCategory]=useState('Startup');
  const [isPublished,setIsPublished]=useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledTime, setScheduledTime] = useState('');

  const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);

  const addFAQ = () => {
    if (faqs.length < 8) {
      setFaqs([...faqs, { question: '', answer: '' }]);
    }
  };

  const removeFAQ = (index) => {
    if (faqs.length <= 5) {
      toast.error('Minimum 5 FAQs required');
      return;
    }
    const updated = [...faqs];
    updated.splice(index, 1);
    setFaqs(updated);
  };

  const handleFaqChange = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };


  const generatecontent = async () => {
    if(!title) return toast.error('Please enter the title')

    try {
      setIsLoading(true)
      const { data } = await axios.post('/api/v1/blog/generateContent', { prompt: title }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      if(data.success) {
        quillRef.current.root.innerHTML = parse(data.data)
      } else { toast.error(data.message) }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsAdding(true)

    if (faqs.length < 5) toast.error('Minimum 5 FAQs required');
    if (isScheduled && !scheduledTime) toast.error('Please select a scheduled time');
    try {
      const blog = {
        title, subtitle, 
        description: quillRef.current.root.innerHTML,
        category, isPublished,
        isScheduled,
        scheduledTime: isScheduled ? scheduledTime : null,
        faqs,
      }

      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog))
      formData.append('image', image)

      const token = localStorage.getItem('token')
      
      const { data } = await axios.post('/api/v1/blog/addBlog', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      if(data.success) {
        toast.success(data.message)
        setImage(false)
        setTitle('')
        setSubtitle('')
        quillRef.current.root.innerHTML = ''
        setCategory('All')
        setIsPublished(false)
        setIsScheduled(false);
        setScheduledTime('');
        setFaqs([{ question: '', answer: '' }]);
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsAdding(false)
    }
  }

  useEffect(()=>{
      if(!quillRef.current && editorRef.current){
        quillRef.current = new Quill(editorRef.current, {theme:'snow'})
      }
  },[])


  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      { <Helmet>
          <title>Post a Blog | Publish Your Ideas Easily</title>
          <meta name="description" content="Create and publish new blog posts easily. Use our rich editor to share your thoughts, ideas, or stories with your audience in just a few clicks.." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta charSet="utf-8" />

      </Helmet> }

      <div className="bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded">

        {/* Thumbnail Upload */}
        <p>Upload thumbnail with suitable File Name</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt={image ? image.name : 'Upload thumbnail'}
            className="mt-2 h-16 rounded cursor-pointer"
          />
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </label>

        {/* Title & Subtitle */}
        <p className="mt-4">Blog title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />

        <p className="mt-4">Sub title</p>
        <input
          type="text"
          placeholder="Type here"
          required
          className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
          onChange={(e) => setSubtitle(e.target.value)}
          value={subtitle}
        />

        {/* Description */}
        <p className="mt-4">Blog description</p>
        <div className="max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative">
          <div ref={editorRef}></div>
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <div className="w-8 h-8 rounded-full border-2 border-t-white animate-spin"></div>
            </div>
          )}
          <button
            disabled={isLoading}
            type="button"
            onClick={generatecontent}
            className="absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer"
          >
            Generate with AI
          </button>
        </div>

        {/* Category */}
        <p className="mt-4">Blog category</p>
        <select
          onChange={(e) => setCategory(e.target.value)}
          name="category"
          className="mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded"
        >
          <option value="">Select category</option>
          {blogCategories.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        {/* FAQs Section */}
        <div>
          <p className="mt-4">Blog FAQs</p>

          {faqs.length < 5 && (
            <p className="text-red-600 text-sm mb-2">⚠ Minimum 5 FAQs required</p>
          )}
          {faqs.length > 8 && (
            <p className="text-red-600 text-sm mb-2">⚠ Maximum 8 FAQs allowed</p>
          )}

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 p-4 border border-gray-200 rounded bg-gray-50 relative group hover:shadow-sm transition-all duration-300"
            >
              {index >= 5 && (
                <button
                  type="button"
                  onClick={() => removeFAQ(index)}
                  className="absolute -top-2 -right-2 bg-gradient-to-tr from-red-500 via-pink-500 to-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center hover:scale-110 hover:rotate-12 transition duration-300"
                  title="Remove FAQ"
                >
                  ×
                </button>
              )}
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Question {index + 1}
              </label>
              <input
                type="text"
                value={faq.question}
                onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                placeholder="Enter question"
                className="w-full p-2 border border-gray-300 rounded mb-3 outline-none"
                required
              />
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Answer
              </label>
              <textarea
                rows="3"
                value={faq.answer}
                onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                placeholder="Enter answer"
                className="w-full p-2 border border-gray-300 rounded outline-none"
                required
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addFAQ}
            disabled={faqs.length >= 8}
            className={`mt-2 px-4 py-2 text-sm ${
              faqs.length >= 8
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            } text-white rounded transition`}
          >
            + Add Another FAQ
          </button>
        </div>

        {/* Publish & Schedule */}
        <div className="mt-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => {
                setIsPublished(e.target.checked);
                if (e.target.checked) {
                  setIsScheduled(false);
                  setScheduledTime('');
                }
              }}
              className="scale-125 cursor-pointer"
            />
            <span className="text-sm">Publish Now</span>
          </label>

          <label className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={isScheduled}
              onChange={(e) => {
                setIsScheduled(e.target.checked);
                if (e.target.checked) setIsPublished(false);
              }}
              className="scale-125 cursor-pointer"
            />
            <span className="text-sm">Schedule Publish</span>
          </label>

          {isScheduled && (
            <div className="mt-2">
              <label className="text-sm block mb-1 text-gray-700">Select Date & Time</label>
              <input
                type="datetime-local"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                className="p-2 border border-gray-300 rounded outline-none"
                required
              />
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          disabled={isAdding || faqs.length < 5 || faqs.length > 8}
          type="submit"
          className="mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm disabled:opacity-50"
        >
          {isAdding ? 'Adding...' : 'Add Blog'}
        </button>
      </div>
    </form>
  )
}

export default Addblog