import { useAppContext } from '../context/AppContext'

const Navbar = () => {

    const { navigate, token } = useAppContext()

    return (
      
      <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
        <div className='xl:hover:cursor-pointer'>
          <p onClick={()=>navigate('/')} className='font-medium text-2xl'>Cospixare <br /> <span className='font-bold font-serif text-blue-600'>Technologies</span></p>
        </div>
        {/* <img onClick={()=>navigate('/')} src={assets.logo} alt="logo" width={5} height={5} className='w-32 sm:w-44 cursor-pointer ' /> */}
        <button onClick={()=>navigate('/admin')} className='text-sm px-8 py-2 bg-primary text-white  rounded-full cursor-pointer'>
          { token ? 'Dashboard' : 'Login' }
        </button>
      </div>
    )
}

export default Navbar