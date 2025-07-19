import { img } from 'motion/react-client';
import React from 'react'

import { useAppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';

const CommentTableitem = ({comment,fetchComments}) => {

    const {axios} = useAppContext()

    const {blog ,createdAt,_id}=comment;
    const BlogDate =new Date(createdAt);

    const approveComment = async () => {
        try {
            const { data } = await axios.put(`/api/v1/admin/approveComment/${_id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            if(data.success) {
                toast.success(data.message)
                await fetchComments()
            } else { toast.error(data.message) }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const deleteComment = async () => {
        try {

            const confirm = window.confirm('Are you sure want to delete this comment?')
            if(!confirm) return;

            const { data } = await axios.delete(`/api/v1/admin/delComment/${_id}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            if(data.success) {
                toast.success(data.message)
                await fetchComments()
            } else { toast.error(data.message) }
        } catch (error) {
            toast.error(error.message)
        }
    }

  return (
    <tr className='order-y border-gray-300'>
        <td className='px-6 py-4'>
            <b className='font-medium text-gray-600'>Blog</b>:{blog.title}
            <br/>
            <br/>
            <b className='font-medium text-gray-600'>Name </b> :{comment.name}
            <br/>
            <br/>
            <b className='font-medium text-gray-600'>Comment</b> :{comment.content}
        </td>
        <td className='px-6 py-4 max-sm:hidden'>
            {BlogDate.toLocaleDateString()}
        </td>
        <td className='px-6 py-4'>
            <div className='inline-flex items-center gap-4'>
                {!comment.isApproved ?
                <img onClick={approveComment} src={assets.tick_icon} className='w-5 hover:scale-110
                transition-all cursor-pointer'/> : <p className='text-xs border 
                border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1'>Approved</p>
                }
                <img onClick={deleteComment} src={assets.bin_icon} alt="" className='w-5 hover:scale-110
                transition-all cursor-pointer' />
            </div>
        </td>
    </tr>
  )
}

export default CommentTableitem