import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'

const Newsletter = () => {

  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleEmail = (e) => {
    const value = e.target.value;
    setEmail(value)
    setIsValid(emailRegex.test(value))
  }

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true)
    try {
      if (!email) return toast.error('Please enter your email');
      console.log(email)
      const { data }  = await axios.post('/api/v1/blog/subscribe', { email });
      console.log(data);
      data.success ? toast.success(data.message) : toast.error(data.message)
    } catch (error) {
      toast.error(error)
    } finally {
      setLoading(false)
      setEmail('')
    }
  }

  return (
    <div className='flex flex-col items-center justify-center text-center space-y-2 my-32'>
        <h1 className='md:text-4xl text-2xl font-semibold'>Never Miss a Blog</h1>
        <p className='md:text-lg text-gray-500/70 pb-8'>  Subscribe to get the latest blog , new tech and exclusive news. </p>
        <form className='flex items-center justify-between max-w-2xl w-full md:h-13 h-12'>
            <input className={`border-2 border-gray-300 ${isValid ? 'focus:border-green-500' : 'focus:border-red-500'} rounded-md h-full border-r-0
            outline-none w-full rounded-r-none px-3 text-gray-500`} type="text"
            placeholder='Enter your email id' onChange={handleEmail} required/>
            <button type='submit' disabled={loading} onClick={handleSubscribe} className='md:px-12 px-8 h-full text-white bg-primary/80
            hover:bg-primary transition-all cursor-pointer rounded-md rounded-l-none'>
              { loading ? (
                <div className='animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent'></div>
              ) : 'Subscribe' }
            </button>
        </form>
    </div>
  )
}

export default Newsletter;