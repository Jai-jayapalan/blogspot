import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '@/context/AppContext';
import toast from 'react-hot-toast';
import { MdEdit, MdDelete, MdDrafts } from 'react-icons/md';

const Draft = () => {
  const navigate = useNavigate();
  const { axios } = useAppContext();
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedDraftId, setSelectedDraftId] = useState(null);

  const retrieveDraft = async () => {
    try {
      const { data } = await axios.get('/api/v1/blog/getDraft');
      if (data.success) {
        setDrafts(data.data || []);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to fetch drafts');
    } finally {
      setLoading(false);
    }
  };

  const handleTrash = async () => {
    setLoading(true);
    try {
      const { data } = await axios.put(`/api/v1/blog/moveToTrash/${selectedDraftId}`);
      if (data.success) {
        toast.success(data.message);
        retrieveDraft();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.message || 'Failed to move to trash');
    } finally {
      setShowModal(false);
      setSelectedDraftId(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    retrieveDraft();
  }, []);

  const handleEdit = (id) => {
    navigate(`/admin/addblog?id=${id}`);
  };

  if (loading) return <p className="p-8 text-center text-gray-500">Loading drafts...</p>;

  if (!drafts.length)
    return <p className="p-8 text-center text-gray-500">No drafts available.</p>;

  return (
    <div className="flex-1 p-4 md:p-10 bg-blue-50/50 min-h-screen">
      <div className="flex items-center mb-6 gap-2">
        <MdDrafts className="text-blue-600" size={26} />
        <h1 className="text-xl md:text-2xl font-semibold text-gray-800">Your Saved Drafts</h1>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="min-w-[700px] w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-100 text-xs uppercase">
            <tr>
              <th className="px-6 py-4">Image</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Created At</th>
              <th className="px-6 py-4">Edit</th>
              <th className="px-6 py-4">Delete</th>
            </tr>
          </thead>
          <tbody>
            {drafts.map((draft) => (
              <tr key={draft?._id || draft?.id} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4">
                  <img
                    src={draft.image}
                    alt={draft.imageAlt}
                    className="w-16 h-10 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4 font-medium">{draft.title}</td>
                <td className="px-6 py-4">{draft.category}</td>
                <td className="px-6 py-4">
                  {new Date(draft.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => handleEdit(draft?._id || draft?.id)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit Draft"
                  >
                    <MdEdit size={20} />
                  </button>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => {
                      setSelectedDraftId(draft?._id || draft?.id)
                      setShowModal(true)
                    }}
                    className="text-red-600 hover:text-red-800"
                    title="Move to Trash"
                  >
                    <MdDelete size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-md animate-fadeIn">
            <h2 className="text-xl font-semibold mb-2 text-gray-800">Move to Trash?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to move this blog to trash? You can restore it later from the Trash section.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
                onClick={handleTrash}
              >
                {loading ? 'Moving...' : 'Move to Trash'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Draft;