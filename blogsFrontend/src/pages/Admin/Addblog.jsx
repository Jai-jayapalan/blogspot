import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import toast from 'react-hot-toast';

import { useAppContext } from '../../context/AppContext';
import { assets, blogCategories } from '../../assets/assets';
import '../../theme.css'
import FloralaEditor from '@/components/Admin/FloralaEditor';

const Addblog = () => {
  
  const { axios } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);

  const [searchParams] = useSearchParams();
  const blogId = searchParams.get('id');

  const quillRef = useRef(null);
  const fileInputRef = useRef();

  const [image, setImage] = useState(false);
  const [dsraft, setDsraft] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState('Startup');
  const [theme, setTheme] = useState('theme-light');
  const [isPublished, setIsPublished] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledTime, setScheduledTime] = useState('');
  const [isPastTime, setIsPastTime] = useState(false);
  const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);
  const [description, setDescription] = useState('');

  const addFAQ = () => {
    if (faqs.length < 8) setFaqs([...faqs, { question: '', answer: '' }]);
  };

  const removeFAQ = (index) => {
    if (faqs.length <= 5) return toast.error('Minimum 5 FAQs required');
    const updated = [...faqs];
    updated.splice(index, 1);
    setFaqs(updated);
  };

  const handleFaqChange = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/v1/blog/getBlog/${blogId}`);
      if (data.success) {
        const { title, subTitle, description, category, isPublished, isScheduled, scheduledTime, image } = data.data;
        setTitle(title)
        setSubtitle(subTitle)
        setCategory(category)
        setIsPublished(isPublished)
        setIsScheduled(isScheduled)
        setDescription(description)
        setScheduledTime(scheduledTime)
        setImage(image)
      }
    } catch (err) {
      toast.error(err?.message);
    }
  };

  const handleScheduledChange = (e) => {
    const value = e.target.value;
    setScheduledTime(value);
    setIsPastTime(new Date(value) <= new Date());
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsAdding(true);

    if (faqs.length < 5) return toast.error('Minimum 5 FAQs required'), setIsAdding(false);
    if (isScheduled && !scheduledTime) return toast.error('Please select a scheduled time'), setIsAdding(false);
    if (isScheduled && new Date(scheduledTime) <= new Date()) {
      toast.warn('Scheduled time cannot be in the past');
      setIsPastTime(true);
      setIsAdding(false);
      return;
    }
    try {
      const blog = {
        title,
        subtitle,
        description,
        category,
        theme,
        isPublished,
        isScheduled,
        scheduledTime: isScheduled ? scheduledTime : null,
        faqs,
      };
      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog));
      formData.append('image', image);
      const { data } = await axios.post('/api/v1/blog/addBlog', formData);
      if (data.success) {
        toast.success(data.message);
        // reset
        setImage(false);
        setTitle('');
        setSubtitle('');
        setCategory('Startup');
        setDescription('');
        setTheme('theme-light');
        setIsPublished(false);
        setIsScheduled(false);
        setScheduledTime('');
        setFaqs([{ question: '', answer: '' }]);
        setIsPastTime(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message || 'something went wrong');
    } finally {
      setIsAdding(false);
    }
  };

  const onSubmitDraft = async (e) => {
    e.preventDefault();
    setIsDrafting(true);

    if (isScheduled && new Date(scheduledTime) <= new Date()) {
      toast.warn('Scheduled time cannot be in the past');
      setIsPastTime(true);
      setIsAdding(false);
      return;
    }
    try {
      const blog = {
        title,
        subtitle,
        description,
        category,
        theme,
        isPublished,
        isScheduled,
        scheduledTime: isScheduled ? scheduledTime : null,
        faqs,
      };
      
      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog));
      if (image) formData.append('image', image);

      const { data } = await axios.post('/api/v1/blog/createDraft', formData);
      if (data.success) {
        toast.success(data.message);
        // reset
        setImage(false);
        setTitle('');
        setSubtitle('');
        setDescription('')
        setCategory('Startup');
        setTheme('theme-light');
        setIsPublished(false);
        setIsScheduled(false);
        setScheduledTime('');
        setFaqs([{ question: '', answer: '' }]);
        setIsPastTime(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message || `Something went wrong`);
    } finally {
      setIsDrafting(false);
    }
  };

  useEffect(() => {
    if(blogId) {
      fetchBlogData()
      setDsraft(true)
    }
  }, [blogId]);

  return (
    <form className="flex-1 h-full overflow-scroll">
      <Helmet>
          <title>Post a Blog | Publish Your Ideas Easily</title>
          <meta name="description" content="Create and publish new blog posts easily." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta charSet="utf-8" />
      </Helmet>

      <div className={`w-full max-w-7xl p-4 md:p-10 sm:m-10 shadow rounded flex flex-col lg:flex-row gap-6 justify-between ${theme}`}>
          {/* Left Side: Form inputs - 2/5 */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4 border-2 border-gray-300 px-4 py-2">
            <p>Upload thumbnail with suitable File Name</p>
            <label htmlFor="image">
              <img
                src={!image ? assets.upload_area : typeof image === 'string' ? image: URL.createObjectURL(image)}
                alt={'Hero-Image'}
                className="mt-2 h-16 rounded cursor-pointer"
              />
              <input onChange={(e) => setImage(e.target.files[0])} ref={fileInputRef} type="file" id="image" accept='image/*' hidden required />
            </label>

            <div>
              <p className="mt-4">Blog title</p>
              <input
                type="text"
                required
                className="w-full mt-2 p-2 border border-gray-300 outline-none rounded"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
              />
            </div>

            <div>
              <p className="mt-4">Sub title</p>
              <input
                type="text"
                required
                className="w-full mt-2 p-2 border border-gray-300 outline-none rounded"
                onChange={(e) => setSubtitle(e.target.value)}
                value={subtitle}
              />
            </div>

            <div>
              <p className="mt-4">Blog category</p>
              <select
                onChange={(e) => setCategory(e.target.value)}
                value={category}
                className="mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded"
              >
                <option value="">Select category</option>
                {blogCategories.map((item, index) => (
                  <option key={index} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <p className="mt-4">Blog Theme</p>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded"
              >
                <option value="theme-light">Light</option>
                <option value="theme-dark">Dark</option>
                <option value="theme-sunset">Sunset</option>
                <option value="theme-pastel">Pastel</option>
                <option value="theme-cyberpunk">Cyberpunk</option>
                <option value="theme-ocean">Ocean</option>
                <option value="theme-desert">desert</option>
                <option value="theme-midnight">midnight</option>
                <option value="theme-aurora">aurora</option>
                <option value="theme-lava">lava</option>
                <option value="theme-forest">forest</option>
                <option value="theme-cloud">cloud</option>
                <option value="theme-autumn">autumn</option>
                <option value="theme-sakura">sakura</option>
                <option value="theme-steampunk">steampunk</option>
                <option value="theme-retro">retro</option>
                <option value="theme-ice">ice</option>
                <option value="theme-neon">neon</option>
                <option value="theme-mountain">mountain</option>
              </select>
            </div>

            <div>
              <p className="mt-4">Blog FAQs</p>
              {faqs.length < 5 && <p className="text-red-600 text-sm mb-2">⚠ Minimum 5 FAQs required</p>}
              {faqs.length > 8 && <p className="text-red-600 text-sm mb-2">⚠ Maximum 8 FAQs allowed</p>}

              <div className={`${theme} transition-all`}>
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="mb-4 p-4 border border-gray-300 rounded relative group hover:shadow-sm transition-all duration-300"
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
                    <label className="block text-sm font-medium mb-1">
                      Question {index + 1}
                    </label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                      placeholder="Enter question"
                      className="w-full p-2 border rounded mb-3 outline-none bg-transparent border-gray-300"
                      required
                    />
                    <label className="block text-sm font-medium mb-1">Answer</label>
                    <textarea
                      rows="3"
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                      placeholder="Enter answer"
                      className="w-full p-2 border rounded outline-none bg-transparent border-gray-300"
                      required
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addFAQ}
                disabled={faqs.length >= 8}
                className={`mt-2 px-4 py-2 text-sm ${faqs.length >= 8 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded transition`}
              >
                + Add Another FAQ
              </button>
            </div>

            <div className="mt-6 space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => {
                    setIsPublished(e.target.checked);
                    setIsScheduled(false);
                    setScheduledTime('');
                  }}
                  className="scale-125"
                />
                <span>Publish Now</span>
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isScheduled}
                  onChange={(e) => {
                    setIsScheduled(e.target.checked);
                    setIsPublished(false);
                  }}
                  className="scale-125"
                />
                <span>Schedule Publish</span>
              </label>

              {isScheduled && (
                <div>
                  <label className="text-sm block mb-1">Select Date & Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={handleScheduledChange}
                    className={`p-2 border ${isPastTime ? 'border-red-500' : 'border-gray-300'} rounded outline-none`}
                    required
                  />
                  {isPastTime && <p className="text-red-500 text-sm">⚠ Please select a future date and time.</p>}
                </div>
              )}
            </div>

            <div className="flex gap-4 mt-6">
              <button
                disabled={isAdding || faqs.length < 2 || faqs.length > 8 || (isScheduled && isPastTime)}
                type="submit"
                onClick={onSubmitHandler}
                className="w-40 h-10 bg-primary text-white rounded text-sm disabled:opacity-50 hover:cursor-pointer"
              >
                {isAdding ? 'Adding...' : 'Add Blog'}
              </button>
              <button
                type="submit"
                onClick={onSubmitDraft}
                disabled={dsraft}
                className="w-40 h-10 bg-black text-white rounded text-sm disabled:opacity-50 hover:cursor-pointer"
              >
                {isDrafting ? 'Saving to Draft...' : 'Save Draft'}
              </button>
            </div>
          </div>

          {/* Right Side: Description Editor - 3/5 */}
          <div className="w-full lg:w-3/5 border-2 border-gray-300 p-4 rounded">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[#000]">Blog description</p>
            </div>

            <FloralaEditor
              ref={quillRef}
              value={description}
              onChange={(e) => {
                console.log(e)
                setDescription(e)
              }}
            />
          </div>
      </div>
    </form>
  );
};
export default Addblog;