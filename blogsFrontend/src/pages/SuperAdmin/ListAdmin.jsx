import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet'
import RightPanel from '@/components/superAdmin/RightPanel'
import toast from 'react-hot-toast'

import { useAppContext } from '@/context/AppContext'

const ListAdmin = () => {
    const { axios, setSelectedAdminId, theme } = useAppContext()
    const [adminData, setAdminData] = useState([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedAdmin, setSelectedAdmin] = useState(null)

    const fetchData = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get('/api/v1/superadmin/admins')
            if (data.success) {
                toast.success(data.message)
                setAdminData(data.data)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to fetch admin data')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const filteredData = adminData.filter(admin =>
        admin.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.phoneNumber?.includes(searchTerm)
    )

    return (
        <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50 min-h-screen'>
            <Helmet>
                <title>Admin List | View Admin Details</title>
                <meta name="description" content="Browse and view detailed admin profiles" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta charSet="utf-8" />
            </Helmet>
            <div className='w-fit mb-2 px-0 flex gap-5 items-center justify-center'>
                <h1 className='text-xl font-bold text-gray-800'>List Admin</h1>
                <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, email, or phone"
                    className={`px-4 py-2 border-2 border-gray-300 bg-white rounded-lg focus:border-gray-300 ${ theme === 'dark' ? 'text-gray-900' : '' }`}
                />
            </div>
            {/* Main container: Responsive flex layout */}
            <div className={`flex flex-col md:flex-row bg-white shadow rounded-lg h-[70vh] max-h-[90vh] overflow-hidden ${ theme === 'dark' ? 'text-gray-900' : '' }`}>
                {/* LEFT PANEL */}
                <div className='w-full md:w-1/4 max-w-[15%] border-b md:border-b-0 md:border-r border-gray-200 overflow-y-auto max-h-full'>
                    <ul className='divide-y divide-gray-100'>
                        {filteredData.map((admin, index) => (
                            <li
                                key={index}
                                onClick={() => {
                                    setSelectedAdmin(admin)
                                    setSelectedAdminId(admin._id)
                                }}
                                className={`px-4 py-3 cursor-pointer hover:bg-blue-100 mt-2 border-2 border-gray-200 max-w-[90%] ml-2 
                                    rounded-lg ${
                                    selectedAdmin?.userEmail === admin.userEmail ? 'bg-gray-100' : ''
                                }`}
                            >
                                {admin.userName || admin.userEmail}
                            </li>
                        ))}
                        {filteredData.length === 0 && (
                            <li className='px-4 py-3 text-gray-500'>No admins found.</li>
                        )}
                    </ul>
                </div>

                {/* RIGHT PANEL */}
                { selectedAdmin && ( 
                    <RightPanel
                        selectedAdmin={selectedAdmin}
                        onAdminDeleted={(deletedId) => {
                            setAdminData((prev) => prev.filter(admin => admin._id !== deletedId));
                            setSelectedAdmin(null);
                            setSelectedAdminId(null);
                        }}
                        fallFn={fetchData}
                    />
                )}
            </div>
        </div>
    )
}

export default ListAdmin;