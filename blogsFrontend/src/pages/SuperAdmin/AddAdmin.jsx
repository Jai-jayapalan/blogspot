import React, { useState, useRef } from 'react'

import { useAppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet';

const AddAdmin = () => {

  const { axios } = useAppContext()
  
  const [image, setImage] = useState(false);
  const [admin, setAdmin] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    phone: ''
  });
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef();
  
  const handleData = (e) => {
    const { name, value } = e.target
    setAdmin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsAdding(true);

    if (!image) {
      toast.error('Image file is missing');
      setIsAdding(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('AdminData', JSON.stringify(admin));
      formData.append('image', image);

      const { data } = await axios.post('/api/v1/superadmin/admin/create', formData);

      if (data.success) {
        toast.success(data.message);
        setAdmin({
          name: '',
          email: '',
          password: '',
          address: '',
          phone: ''
        });
        setImage(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 min-h-screen overflow-y-auto p-4 sm:p-6'>
      {<Helmet>
        <title>Add new Admin | Create Admin user Easily</title>
        <meta name="description" content="Create and publish new blog posts easily. Use our rich editor to share your thoughts, ideas, or stories with your audience in just a few clicks.." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Helmet>}

      <div className="bg-white w-full max-w-3xl mx-auto p-4 sm:p-6 md:p-10 mt-4 sm:mt-10 shadow rounded-lg">
        <h1 className='text-3xl text-center font-bold'>Create new User</h1>
        {/* Thumbnail Upload */}
        <p>Upload Profile</p>
        <label htmlFor="image">
          <img
            src={!image ? assets.upload_area : URL.createObjectURL(image)}
            alt={image ? image.name : 'Admin-profile'}
            className="mt-2 h-20 sm:h-24 md:h-28 rounded cursor-pointer object-cover"
          />
          <input
            onChange={(e) => setImage(e.target.files[0])}
            ref={fileInputRef}
            type="file"
            id="image"
            accept='image/*'
            hidden
            required
          />
        </label>
        <p className="mt-4">Admin Name</p>
        <input
          type="text"
          name='name'
          placeholder="Type admin name"
          value={admin.name}
          onChange={handleData}
          required
          className="w-[50%] mt-2 p-2 border border-gray-300 outline-none rounded"
        />
        <p className="mt-4">Email</p>
        <input
          type="text"
          name='email'
          value={admin.email}
          placeholder="Type Email id"
          onChange={handleData}
          pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
          required
          className="w-[50%] mt-2 p-2 border border-gray-300 outline-none rounded"
        />
        <p className="mt-4">Password</p>
        <input
          type="text"
          name='password'
          value={admin.password}
          placeholder="Type Password"
          onChange={handleData}
          required
          className="w-[50%] mt-2 p-2 border border-gray-300 outline-none rounded"
        />
        <p className="mt-4">Phone Number</p>
        <input
          type="text"
          name='phone'
          value={admin.phone}
          placeholder="Type Mobile number"
          onChange={handleData}
          pattern="^[6-9]\d{9}$"
          required
          className="w-[50%] mt-2 p-2 border border-gray-300 outline-none rounded"
        />
        <p className="mt-4">Address</p>
        <input
          type="text"
          name='address'
          value={admin.address}
          placeholder="Type Address"
          onChange={handleData}
          required
          className="w-[50%] mt-2 p-2 border border-gray-300 outline-none rounded"
        />
        {/* Submit Button */}
        <button
          type="submit"
          disabled={isAdding}
          className="mt-8 w-full sm:w-40 h-10 bg-primary block text-white rounded cursor-pointer text-sm disabled:opacity-50"
        >
          {isAdding ? 'Creating...' : 'Create Admin'}
        </button>
      </div>
    </form>
  )
}

export default AddAdmin