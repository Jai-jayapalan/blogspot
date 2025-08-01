const BlogCard = ({ blog }) => {
    const [transferMode, setTransferMode] = useState(false)
    const [newOwner, setNewOwner] = useState("")
    const [loading, setLoading] = useState(false)

    const handleTransfer = async () => {
        try {
            setLoading(true)
            // Call your API to transfer ownership
            // e.g., await axios.put(`/api/v1/blogs/${blog._id}/transfer`, { newOwner })
            console.log(`Transferring blog ${blog.title} to ${newOwner}`)
            // Show success toast
            toast.success("Blog transferred successfully!")
            setTransferMode(false)
        } catch (err) {
            toast.error("Failed to transfer blog")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='border rounded-md p-4 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center'>
            <div>
                <h4 className='font-medium'>{blog.title}</h4>
                <p className='text-sm text-gray-500'>Blog ID: {blog._id}</p>
            </div>

            <div className='mt-3 sm:mt-0'>
                {transferMode ? (
                    <div className='flex flex-col sm:flex-row items-start sm:items-center gap-2'>
                        <input
                            type='text'
                            placeholder='New Owner Email'
                            className='border px-2 py-1 rounded-md text-sm'
                            value={newOwner}
                            onChange={(e) => setNewOwner(e.target.value)}
                        />
                        <button
                            className='bg-green-500 text-white px-3 py-1 rounded-md text-sm'
                            onClick={handleTransfer}
                            disabled={loading || !newOwner}
                        >
                            {loading ? "Updating..." : "Confirm"}
                        </button>
                        <button
                            className='text-red-500 text-sm underline'
                            onClick={() => setTransferMode(false)}
                        >
                            Cancel
                        </button>
                    </div>
                ) : (
                    <button
                        className='bg-blue-500 text-white px-3 py-1 rounded-md text-sm'
                        onClick={() => setTransferMode(true)}
                    >
                        Transfer
                    </button>
                )}
            </div>
        </div>
    )
}

export default BlogCard;