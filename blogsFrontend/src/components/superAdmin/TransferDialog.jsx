import { IoClose } from 'react-icons/io5';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '@/context/AppContext';
import Loader from '../Loader';

const TransferDialog = ({ fromEmail, onClose, onTransferSuccess, BlogId }) => {

  const { axios } = useAppContext()

  const [toEmail, setToEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTransfer = async () => {
    setLoading(true)
    try {
      const response = await axios.put('/api/v1/superadmin/admin/transfer-blog', {
        fromAdminEmail: fromEmail,
        toAdminEmail: toEmail,
        blogId: BlogId
      });

      const data = response.data;

      if (data.success) {
        toast.success(data.message);
        onTransferSuccess?.();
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
      <div className="bg-zinc-900 text-white p-6 rounded-xl shadow-xl w-full max-w-md relative">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
          onClick={onClose}
        >
          <IoClose />
        </button>

        {/* Title */}
        <h2 className="text-lg font-semibold mb-2">Transfer Blog</h2>
        <p className="text-sm text-gray-400 mb-4">Transfer this blog to another admin.</p>

        {/* Input Row */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">From</label>
            <input
              type="email"
              value={fromEmail}
              readOnly
              disabled={true}
              className="w-full mt-1 p-2 rounded-md bg-zinc-800 border border-zinc-700 text-gray-400"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">To</label>
            <input
              type="email"
              placeholder="Enter recipient email"
              value={toEmail}
              disabled={loading}
              onChange={(e) => setToEmail(e.target.value)}
              className="w-full mt-1 p-2 rounded-md bg-zinc-800 border border-zinc-700"
            />
          </div>
        </div>

        {/* Transfer Button */}
        <button
          onClick={handleTransfer}
          disabled={loading}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md"
        >
          { loading ? 'Transfering Data...' :'Transfer Blog' }
        </button>
      </div>
    </div>
  );
};

export default TransferDialog;