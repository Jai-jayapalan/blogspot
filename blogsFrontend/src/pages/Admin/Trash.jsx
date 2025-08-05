import React, { useEffect, useState } from 'react';
import { useAppContext } from '@/context/AppContext';
import toast from 'react-hot-toast';
import {
  MdRestore,
  MdDeleteForever,
  MdDeleteSweep,
  MdGridView,
  MdTableChart
} from 'react-icons/md';

const Trash = () => {
  const { axios } = useAppContext();
  const [trash, setTrash] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');

  const [selectedBlog, setSelectedBlog] = useState(null);
  const [actionType, setActionType] = useState(null); // 'restore' | 'delete'
  const [showModal, setShowModal] = useState(false);

  const getTrash = async () => {
    try {
      const { data } = await axios.get('/api/v1/blog/getFromTrash');
      if (data.success) {
        setTrash(data?.data || []);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Failed to fetch trash');
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id) => {
    try {
      const { data } = await axios.put(`/api/v1/blog/moveToTrash/${id}`);
      toast.success(data.message);
      getTrash();
    } catch (err) {
      toast.error(err?.message || 'Restore failed');
    }
  };

  const handlePermanentDelete = async (id) => {
    try {
      const { data } = await axios.delete(`/api/v1/blog/del/${id}`);
      toast.success(data.message);
      getTrash();
    } catch (err) {
      toast.error(err?.message || 'Delete failed');
    }
  };

  useEffect(() => {
    getTrash();
  }, []);

  if (loading) return <p className="p-6 text-center text-gray-500">Loading trashed blogs...</p>;
  if (!trash.length) return <p className="p-6 text-center text-gray-500">No blogs in trash.</p>;

  return (
    <div className="flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen">
      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <MdDeleteSweep className="text-red-600" size={26} />
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">Your Trashed Blogs</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-full ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            title="Grid View"
          >
            <MdGridView size={20} />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-full ${viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            title="Table View"
          >
            <MdTableChart size={20} />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trash.map((blog) => (
            <div
              key={blog?._id || blog?.id}
              className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col hover:shadow-lg transition"
            >
              <img src={blog.image} alt={blog.imageAlt} className="w-full h-40 object-cover" />
              <div className="p-4 flex-1">
                <h2 className="text-lg font-semibold mb-1">{blog.title}</h2>
                <p className="text-sm text-gray-500 mb-2">{blog.subTitle}</p>
                <p className="text-xs text-gray-400">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex justify-between px-4 py-3 border-t">
                <button
                  onClick={() => {
                    setSelectedBlog(blog);
                    setActionType('restore');
                    setShowModal(true);
                  }}
                  className="flex items-center gap-1 text-green-600 hover:text-green-800"
                >
                  <MdRestore size={18} /> Restore
                </button>
                <button
                  onClick={() => {
                    setSelectedBlog(blog);
                    setActionType('delete');
                    setShowModal(true);
                  }}
                  className="flex items-center gap-1 text-red-600 hover:text-red-800"
                >
                  <MdDeleteForever size={18} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Table View
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-100 text-xs uppercase">
              <tr>
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Subtitle</th>
                <th className="px-6 py-4">Created At</th>
                <th className="px-6 py-4">Restore</th>
                <th className="px-6 py-4">Delete</th>
              </tr>
            </thead>
            <tbody>
              {trash.map((blog) => (
                <tr key={blog._id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img
                      src={blog.image}
                      alt={blog.imageAlt}
                      className="w-16 h-10 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium">{blog.title}</td>
                  <td className="px-6 py-4">{blog.subTitle}</td>
                  <td className="px-6 py-4">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => {
                        setSelectedBlog(blog);
                        setActionType('restore');
                        setShowModal(true);
                      }}
                      className="text-green-600 hover:text-green-800"
                      title="Restore"
                    >
                      <MdRestore size={18} />
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => {
                        setSelectedBlog(blog);
                        setActionType('delete');
                        setShowModal(true);
                      }}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <MdDeleteForever size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && selectedBlog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-md">
            <h2 className="text-lg font-semibold mb-2 text-gray-800">
              {actionType === 'restore' ? 'Restore Blog' : 'Delete Blog'}
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to{' '}
              <span className="font-semibold">
                {actionType === 'restore' ? 'restore' : 'permanently delete'}
              </span>{' '}
              <strong>{selectedBlog.title}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  if (actionType === 'restore') {
                    await handleRestore(selectedBlog?._id || selectedBlog?.id);
                  } else if (actionType === 'delete') {
                    await handlePermanentDelete(selectedBlog?._id || selectedBlog?.id);
                  }
                  setShowModal(false);
                }}
                className={`px-4 py-2 rounded-md text-white ${
                  actionType === 'restore'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trash;