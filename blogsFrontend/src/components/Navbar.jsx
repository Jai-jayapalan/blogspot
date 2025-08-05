import { useAppContext } from '../context/AppContext'
import ThemeToggleButton from './ThemeToggleButton'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const { token, role } = useAppContext()
  const navigate = useNavigate()

  return (
    <div className='flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8 md:px-12 xl:px-20'>
      {/* Brand */}
      <div className='cursor-pointer' onClick={() => navigate('/')}>
        <p className='text-xl sm:text-2xl font-medium leading-tight'>
          Cospixare <br />
          <span className='font-bold font-serif text-blue-600'>Technologies</span>
        </p>
      </div>
      <div className='flex justify-between items-center gap-10 px-4 py-2'>
        <ThemeToggleButton />
        {/* Button */}
        <button
          onClick={() => navigate(`${role === 'Admin' ? '/admin' : '/superAdmin'}`)}
          className='text-sm sm:text-base px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition cursor-pointer'
        >
          {token ? 'Dashboard' : 'Login'}
        </button>
      </div>
    </div>
  )
}

export default Navbar;