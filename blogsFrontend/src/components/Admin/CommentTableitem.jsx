import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';
import toast from 'react-hot-toast';

const CommentTableitem = ({ comment, fetchComments }) => {
  const { axios } = useAppContext();
  const { blog, createdAt, id: _id } = comment;
  const BlogDate = new Date(createdAt);

  const [modalData, setModalData] = useState({
    isOpen: false,
    action: '', // 'approve' or 'delete'
  });

  const handleAction = async () => {
    try {
      if (modalData.action === 'approve') {
        const { data } = await axios.put(`/api/v1/admin/approveComment/${_id}`);
        if (data.success) {
          toast.success(data.message);
          await fetchComments();
        } else {
          toast.error(data.message);
        }
      } else if (modalData.action === 'delete') {
        const { data } = await axios.delete(`/api/v1/admin/delComment/${_id}`);
        if (data.success) {
          toast.success(data.message);
          await fetchComments();
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setModalData({ isOpen: false, action: '' });
    }
  };

  return (
    <>
      <tr className='border-y border-gray-300'>
        <td className='px-6 py-4'>
          <b className='font-medium text-gray-600'>Blog</b>: {blog?.title}
          <br /><br />
          <b className='font-medium text-gray-600'>Name</b>: {comment.name}
          <br /><br />
          <b className='font-medium text-gray-600'>Comment</b>: {comment.content}
        </td>
        <td className='px-6 py-4 max-sm:hidden'>
          {BlogDate.toLocaleDateString()}
        </td>
        <td className='px-6 py-4'>
          <div className='flex justify-center items-center gap-4'>
            {!comment.isApproved ? (
              <img
                onClick={() => setModalData({ isOpen: true, action: 'approve' })}
                src={assets.tick_icon}
                className='w-5 cursor-pointer hover:scale-110 transition-all'
              />
            ) : (
              <p className='text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1'>
                Approved
              </p>
            )}
            <img
              onClick={() => setModalData({ isOpen: true, action: 'delete' })}
              src={assets.bin_icon}
              alt=""
              className='w-5 cursor-pointer hover:scale-110 transition-all'
            />
          </div>
        </td>
      </tr>

      {/* Modal */}
      {modalData.isOpen && (
        <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[90%] max-w-md text-center shadow-xl">
            <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
              {modalData.action === 'approve' ? 'Approve Comment?' : 'Delete Comment?'}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you want to {modalData.action} this comment?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                onClick={handleAction}
              >
                Yes
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setModalData({ isOpen: false, action: '' })}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CommentTableitem;