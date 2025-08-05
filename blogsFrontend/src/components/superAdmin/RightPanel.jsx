import React, { useState, useEffect } from 'react'
import { LuInbox } from 'react-icons/lu'
import { SlLocationPin } from "react-icons/sl";
import { MdOutlineMailOutline } from "react-icons/md";
import { CiPhone } from "react-icons/ci";
import BlogTable from './BlogTable';
import toast from 'react-hot-toast';
import { useAppContext } from '@/context/AppContext';
import DeleteAccount from './DeleteAccount';

const RightPanel = ({ selectedAdmin, onAdminDeleted, fallFn }) => {

  const [AdminBlogs, setAdminBlogs] = useState();
  const { id:AdminId } = selectedAdmin
  const { axios } = useAppContext()

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const fetchSlctedAdminBlogs = async () => {
    try {
      const { data } = await axios.get(`/api/v1/superadmin/admin/${AdminId}/blogs`)
      if(data.success){
        toast.success(data.message)
        setAdminBlogs(data.data)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error?.message)
    }
  }

  useEffect(() => {
    fetchSlctedAdminBlogs()
  }, [AdminId])
  
  return (
    <div className='px-4 py-2 w-full overflow-y-auto max-h-[70vh]'>
      {selectedAdmin ? (
        <div>
          {/* Profile Section */}
          <div className='flex flex-col sm:flex-row sm:gap-10 items-center'>
            <img
              src={selectedAdmin.profilePic}
              alt='admin-pic'
              className='w-24 h-24 rounded-full border-4 border-white shadow-md object-fill'
            />
            <div>
              <h2 className='mt-4 text-xl font-semibold'>{selectedAdmin.userName}</h2>
              <p className='text-gray-500 flex items-center gap-2'>
                <MdOutlineMailOutline /> <a href={`mailto:${selectedAdmin?.userEmail}`} target='_parent'>{selectedAdmin?.userEmail}</a>
              </p>
              <p className='text-sm text-gray-400 mt-1 flex items-center space-x-2 gap-2'>
                <CiPhone /> {selectedAdmin.phoneNumber || 'N/A'}
              </p>
              <p className='text-sm text-gray-400 mt-1 flex items-center space-x-2 gap-2'>
                <SlLocationPin /> {selectedAdmin.address || 'N/A'}
              </p>
              {/* Delete Button */}
              <div className='flex justify-center sm:justify-start mt-4'>
                <button 
                  onClick={() => setIsDeleteOpen(true)}
                  className='px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 relative left-48 hover:cursor-pointer'>
                  Delete Account
              </button>
              </div>
              {isDeleteOpen && (
                <DeleteAccount
                  onClose={() => setIsDeleteOpen(false)}
                  adminId={selectedAdmin?.id || selectedAdmin?._id}
                  fetchAdminList={fallFn}
                  onDeleteSuccess={() => {
                    setIsDeleteOpen(false);
                    onAdminDeleted(selectedAdmin?._id || selectedAdmin?.id);
                  }}
                />
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className='flex justify-start gap-6 text-sm font-medium text-gray-600 border-b pb-2'>
            <button className='text-indigo-600 border-b-2 border-indigo-600'>Blogs</button>
          </div>

          {/* Blog Section */}
          <div>
            <h3 className='text-lg font-semibold mb-2'>Blogs by this admin:</h3>
            {AdminBlogs && AdminBlogs.length > 0 ? (
              <BlogTable 
                blogs={AdminBlogs}
                currentAdminEmail={selectedAdmin?.userEmail} 
                refetchBlogs={fetchSlctedAdminBlogs} 
              />
            ) : (
              <p className='text-gray-400'>No blogs available.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 space-y-2">
          <LuInbox className="text-4xl" />
          <span>Select an admin to view their details</span>
        </div>
      )}
    </div>
  )
}

export default RightPanel;