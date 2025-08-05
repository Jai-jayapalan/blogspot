import React, { useEffect, useState } from 'react'
import { LuInbox } from "react-icons/lu";

import { useAppContext } from '@/context/AppContext'
import CommentTableitem from '@/components/Admin/CommentTableitem'
import { Helmet } from 'react-helmet';

import toast from 'react-hot-toast'

const Comments = () => {
  const { axios, theme } = useAppContext()

  const [comments,setComments]=useState([])
  const [filter,setFilter]=useState('Not Approved')

  const fetchComments = async () => {
    try {
      const { data } = await axios.get('/api/v1/admin/comments')
      data.success ? setComments(data?.data || []) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    fetchComments()
  },[])

  if(comments == []) toast.info("No comments on database")

  return (
    <div className='flex-1 p-4 sm:p-6 md:p-10 bg-blue-50/50 min-h-screen'>
      {<Helmet>
        <title> View & Post Comments | Join the Conversation Today </title>
        <meta name="description" content="Read and share your thoughts through comments. Join discussions, give feedback, and engage with our blogging community in real time.." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Helmet> }
      <div className='flex flex-wrap justify-between items-center gap-4 max-w-full sm:max-w-3xl'>
       <h1 className={`font-bold bg-blue-500 px-4 py-2 rounded-2xl text-white ${theme === 'dark' ? 'bg-gray-800 px-4 py-2 rounded-lg' : ''}`}>Comments</h1>
       <div className='flex gap-4'>
        <button onClick={()=>setFilter('Approved')}className={`shadow-custom-sm border rounded-full px-4 py-2
          cursor-pointer text-xs ${filter ==='Approved' ? 'text-primary': 'text-gray-700'}`}>
        Approved</button>
        <button onClick={()=>setFilter('Not Approved')} className={`shadow-custom-sm border rounded-full px-4 py-1
          cursor-pointer text-xs ${filter ==='Not Approved' ? 'text-primary': 'text-gray-700'}`}>
        Not Approved</button>
       </div>
      </div>
      <div className='relative h-[300px] w-full overflow-x-auto mt-4 bg-white shadow rounded-lg scrollbar-hide'>
        <table className='min-w-[600px] w-full text-sm text-gray-500'>
          <thead className='text-xs text-gray-700 text-left uppercase'>
            <tr>
              <th scope='col' className='px-6 py-3'>Blog Title & Comment</th>
              <th scope='col' className='px-6 py-3 max-sm:hidden'>Date</th>
              <th scope='col' className='px-6 py-3 '>Action</th>
            </tr>
          </thead>
          <tbody>
          {(() => {
            const filteredComments = comments.filter(comment =>
              filter === 'Approved' ? comment.isApproved === true : comment.isApproved === false
            );

            if (filteredComments.length === 0) {
              return (
                <tr>
                  <td colSpan="3" className="text-center py-10 text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <LuInbox className="text-4xl" />
                      <span>No comments found</span>
                    </div>
                  </td>
                </tr>
              );
            }
            return filteredComments.map((comment, index) => (
              <CommentTableitem
                key={comment?._id || comment?.id}
                comment={comment}
                index={index + 1}
                fetchComments={fetchComments}
              />
            ));
          })()}
        </tbody>
        </table>
      </div>
    </div>
  )
}

export default Comments;