import React, { useEffect, useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import getUsrInfo  from '../../utils/getUsrInfo';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar';

const Login = () => {
  const { axios, setToken, setRole, role, theme } = useAppContext();

  const navigate = useNavigate()

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPopup, setShowForgotPopup] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotOtpSent, setForgotOtpSent] = useState(false);
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotOtpVerified, setForgotOtpVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [logInusr, setLogInusr] = useState({});
  const [otpSent, setOtpSent] = useState({
    otpsnd: false,
    otpval: '',
    isOTPverified: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const { otpsnd, isOTPverified, otpval } = otpSent;
  const [showPassword, setShowPassword] = useState(false);

  const handleSendForgotOtp = async () => {
    try {
      const { data } = await axios.post('/api/v1/otp/reqOTP', {
        email: forgotEmail,
        role: 'superAdmin',
        logInusr
      });
      if (data.success) {
        toast.success(data.message);
        setForgotOtpSent(true);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
    }
  };

  const handleVerifyForgotOtp = async () => {
    try {
      const { data } = await axios.post('/api/v1/otp/verifyOTP', {
        email: forgotEmail,
        otp: forgotOtp,
        role: 'superAdmin',
      });
      if (data.success) {
        toast.success(data.message);
        setForgotOtpVerified(true);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
    }
  };

  const handleChangePassword = async () => {
    try {
      const { data } = await axios.post('/api/v1/superadmin/resetPassword', {
        email: forgotEmail,
        newPassword,
      });
      if (data.success) {
        toast.success(data.message);
        setShowForgotPopup(false);
        // reset state
        setForgotEmail('');
        setForgotOtp('');
        setNewPassword('');
        setForgotOtpSent(false);
        setForgotOtpVerified(false);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message);
    }
  }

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
      const { data } = await axios.post('/api/v1/otp/reqOTP', { email, logInusr, role });
      if (data.success) {
        toast.success(data.message);
        setOtpSent({ otpsnd: true, otpval: '', isOTPverified: false });
      } else if (data.success == false) {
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
      const { data } = await axios.post('/api/v1/otp/verifyOTP', { email, otp: otpval, role });
      if (data.success) {
        toast.success(data.message);
        setOtpSent((prev) => ({ ...prev, isOTPverified: true }));
      } else if (data.success == false) {
        toast.error(data.message);
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || error.message || 'Something went wrong';
      toast.error(errMsg);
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
        role,
      });

      if (data.success) {
        setToken(data.token);
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRole', data.role);
        localStorage.setItem('userId', data.userId)
        localStorage.setItem('userData', data.data)
        setRole(data.role);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        // Redirect based on role
        if (data.role == 'Admin') {
          navigate('/admin')
        } else if (data.role == 'superAdmin') {
          navigate('/superadmin')
        }
      } else if (data.success == false) {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      setEmail('')
      setPassword('')
      setOtpSent({
        otpsnd: false,
        otpval: '',
        isOTPverified: false,
      })
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className='flex flex-1 items-center justify-center px-4 py-8'>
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
          <div className='flex justify-between items-center py-2 px-4'>
            <button className={`font-bold ${role=='superAdmin' && 'bg-[#6156E7] text-white'} py-2 px-4 rounded-md cursor-pointer`} onClick={()=>{
              setRole('superAdmin')
              localStorage.setItem('userRole', 'superAdmin');
              }}>Super Admin</button>
            <button className={`font-bold ${(role=='Admin') && 'bg-[#6156E7] text-white'} py-2 px-4 rounded-md cursor-pointer`} onClick={()=>{
              setRole('Admin')
              localStorage.setItem('userRole', 'Admin');
              }}>Admin</button>
          </div>
          <div className='flex flex-col items-center justify-center'>
            <div className='w-full py-6 text-center'>
              <h1 className='text-3xl font-blod'>
                <span className='text-primary'>{role} </span>Login
              </h1>
              <p className='font-light'>Enter the credentials to access the {role} panel</p>
            </div>
            <form
              onSubmit={handleSubmit}
              className='mt-6 w-full sm:max-w-md text-gray-600'
            >
              <div className='flex flex-col'>
                <label className='dark:text-white'>Email</label>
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
                    } border-b-2 border-gray-300 p-2 outline-non mb-6 dark:outline-0`}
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
                  <label className='dark:text-white'>OTP</label>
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
                <label className='dark:text-white'>Password</label>
                <div className="relative mb-6">
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder='Enter your password'
                    className='w-full border-b-2 border-gray-300 p-2 pr-10 outline-none'
                    autoComplete='current-password'
                  />
                  <span
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xl text-gray-500 cursor-pointer"
                    onClick={() => setShowPassword(prev => !prev)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </div>
                { role == 'superAdmin' && <p onClick={() => setShowForgotPopup(true)}
                   className='text-blue-800 hover:cursor-pointer hover:underline mb-5' >Forgot password?</p> }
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
            {showForgotPopup && (
              <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
                <div className={`bg-white rounded-lg p-6 w-full max-w-sm relative shadow-xl ${theme==='dark' ? 'dark:bg-[#0B111C] dark:border-white dark:border-2' : ''}`}>
                  <button
                    onClick={() => setShowForgotPopup(false)}
                    className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl cursor-pointer"
                  >
                    &times;
                  </button>
                  <h2 className={`text-lg font-semibold mb-4 text-center ${theme=='dark'? 'text-gray-300' : ''}`}>Reset Password</h2>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className={`w-full mb-3 border border-gray-300 rounded p-2 ${theme=='dark' && 'dark:text-gray-200'}`}
                    required
                  />

                  {!forgotOtpSent ? (
                    <button
                      className="w-full bg-blue-600 text-white py-2 rounded mb-2 cursor-pointer hover:bg-blue-700 transition"
                      onClick={async () => {
                        setForgotLoading(true);
                        await handleSendForgotOtp();
                        setForgotLoading(false);
                      }}
                      disabled={forgotLoading}
                    >
                      {forgotLoading ? 'Sending OTP...' : 'Send OTP'}
                    </button>
                  ) : !forgotOtpVerified ? (
                    <>
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={forgotOtp}
                        onChange={(e) => setForgotOtp(e.target.value)}
                        className={`w-full mb-3 border border-gray-300 rounded p-2 ${theme=='dark' && 'dark:text-gray-200'}`}
                      />
                      <button
                        className="w-full bg-blue-600 text-white py-2 rounded mb-2 cursor-pointer hover:bg-blue-700 transition"
                        onClick={async () => {
                          setForgotLoading(true);
                          await handleVerifyForgotOtp();
                          setForgotLoading(false);
                        }}
                        disabled={forgotLoading}
                      >
                        {forgotLoading ? 'Verifying...' : 'Verify OTP'}
                      </button>
                    </>
                  ) : (
                    <>
                      <input
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={`w-full mb-3 border border-gray-300 rounded p-2 ${theme=='dark' && 'dark:text-gray-200'}`}
                      />
                      <button
                        className="w-full bg-green-600 text-white py-2 rounded cursor-pointer hover:bg-green-700 transition"
                        onClick={async () => {
                          setForgotLoading(true);
                          await handleChangePassword();
                          setForgotLoading(false);
                        }}
                        disabled={forgotLoading}
                      >
                        {forgotLoading ? 'Changing...' : 'Change Password'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;