import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import getUsrInfo  from '../../utils/getUsrInfo';

const Login = () => {
  const { axios, setToken } = useAppContext();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [logInusr, setLogInusr] = useState({});
  const [otpSent, setOtpSent] = useState({
    otpsnd: false,
    otpval: '',
    isOTPverified: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const { otpsnd, isOTPverified, otpval } = otpSent;

  useEffect(() => {
    const usrInfo = async () => {
      const usrData = await getUsrInfo();
      setLogInusr(usrData);
    };
    usrInfo();
  }, []);

  const sendOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/v1/otp/reqOTP', { email, logInusr });
      if (data.success) {
        toast.success(data.message);
        setOtpSent({ otpsnd: true, otpval: '', isOTPverified: false });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.message || error);
    }
    setIsLoading(false);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/v1/otp/verifyOTP', { email, otp: otpval });
      if (data.success) {
        toast.success(data.message);
        setOtpSent((prev) => ({ ...prev, isOTPverified: true }));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.message || error);
    }
    setIsLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isOTPverified && otpsnd) {
      toast.error('Please verify OTP before logging in.');
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/v1/admin/login', {
        email,
        password,
        logInusr,
      });

      if (data.success) {
        setToken(data.token);
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setIsLoading(false);
  };

  return (
    <div className='flex items-center justify-center h-screen'>
      <div
        className='w-full max-w-sm p-6 max-md:m-6 border border-primary/30
        shadow-xl shadow-primary/15 rounded-lg relative'
      >
        {isLoading && (
          <div
            className='absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center
          bg-black/10 mt-0 z-10'
          >
            <div className='w-10 h-10 rounded-full border-3 border-t-blue-600 animate-spin'></div>
          </div>
        )}
        <div className='flex flex-col items-center justify-center'>
          <div className='w-full py-6 text-center'>
            <h1 className='text-3xl font-blod'>
              <span className='text-primary'>Admin</span>Login
            </h1>
            <p className='font-light'>Enter the credentials to access the admin panel</p>
          </div>
          <form
            onSubmit={handleSubmit}
            className='mt-6 w-full sm:max-w-md text-gray-600'
          >
            <div className='flex flex-col'>
              <label>Email</label>
              <div className='flex justify-between'>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  type='email'
                  required
                  placeholder='Enter your Email'
                  autoComplete='email'
                  className={`${
                    otpsnd || isOTPverified ? 'w-full transition-all' : ''
                  } border-b-2 border-gray-300 p-2 outline-non mb-6`}
                />
                {!otpsnd && !isOTPverified && (
                  <button
                    className='w-fit h-fit py-1.5 px-3 font-medium bg-primary text-white rounded cursor-pointer hover:bg-primary/90 transition-all disabled:bg-gray-600 whitespace-nowrap text-sm'
                    onClick={sendOtp}
                    disabled={isLoading}
                  >
                    Send OTP
                  </button>
                )}
              </div>
            </div>

            {(otpsnd || isOTPverified) && (
              <div className='flex flex-col'>
                <label>OTP</label>
                <div className='flex justify-between'>
                  <input
                    onChange={(e) =>
                      setOtpSent((prev) => ({ ...prev, otpval: e.target.value }))
                    }
                    value={otpval}
                    type='text'
                    required
                    placeholder='Enter your OTP'
                    disabled={isOTPverified}
                    className='w-full border-b-2 border-gray-300 p-2 outline-none mb-6'
                  />
                  {!isOTPverified && (
                    <button
                      className='w-fit h-fit py-1.5 px-3 font-medium bg-primary text-white rounded cursor-pointer hover:bg-primary/90 transition-all whitespace-nowrap text-sm'
                      onClick={verifyOtp}
                      disabled={isLoading}
                    >
                      Verify OTP
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className='flex flex-col'>
              <label>Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type='password'
                required
                placeholder='Enter your password'
                className='border-b-2 border-gray-300 p-2 outline-non mb-6'
                autoComplete='current-password'
              />
              <button
                type='submit'
                className={`w-full py-3 font-medium bg-black text-white rounded transition-all
                  ${isLoading || !isOTPverified ? 'opacity-50 cursor-[no-drop]' : 'cursor-pointer hover:bg-black'}
                `}
                disabled={isLoading || !isOTPverified}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
