import { IoClose } from 'react-icons/io5';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '@/context/AppContext';

const DeleteAccount = ({ onClose, onDeleteSuccess, adminId, fetchAdminList }) => {

  const { axios } = useAppContext()
  const [loading, setLoading] = useState(false);

  const DeleteAccount = async () => {
    setLoading(true)
    try {
      const response = await axios.delete(`/api/v1/superadmin/admin/${adminId}`);

      const data = response.data;

      if (data.success) {
        toast.success(data.message);
        onDeleteSuccess();
        fetchAdminList();
      } else {
        toast.error(data.message);
      }
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-zinc-900 text-white p-4 sm:p-6 rounded-xl shadow-xl w-[90%] max-w-md relative">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
          onClick={onClose}
        >
          <IoClose />
        </button>

        {/* Title */}
        <h2 className="text-lg font-semibold mb-2">Delete Account</h2>
        <p className="text-sm text-gray-400 mb-4">Are you sure want to delete this account?</p>

        {/* Delete Button */}
        <button
          onClick={DeleteAccount}
          disabled={loading}
          className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md"
        >
          { loading ? 'Deleting Account...' :'Delete Account' }
        </button>
      </div>
    </div>
  );
};

export default DeleteAccount;