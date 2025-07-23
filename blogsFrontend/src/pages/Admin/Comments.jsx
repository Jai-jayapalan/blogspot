import React, { useEffect, useState } from 'react'

import { useAppContext } from '../../context/AppContext'
import CommentTableitem from '../../components/Admin/CommentTableitem'
import { Helmet } from 'react-helmet';


import toast from 'react-hot-toast'

const Comments = () => {

  const { axios } = useAppContext()

  const [comments,setComments]=useState([])
  const [filter,setFilter]=useState('Not Approved')

  const fetchComments =async()=>{
    try {
      const { data } = await axios.get('/api/v1/admin/comments', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      data.success ? setComments(data.data) : toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    fetchComments()
  },[])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16 bg-blue-50/50 h-[80vh]'>

      {<Helmet>
        <title> View & Post Comments | Join the Conversation Today </title>
        <meta name="description" content="Read and share your thoughts through comments. Join discussions, give feedback, and engage with our blogging community in real time.." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />

      </Helmet> }

      <div className='flex justify-between items-center max-w-3xl'>
       <h1 >Comments</h1>
       <div className='flex gap-4'>
        <button onClick={()=>setFilter('Approved')}className={`shadow-custom-sm border rounded-full px-4 py-1
          cursor-pointer text-xs ${filter ==='Approved' ? 'text-primary': 'text-gray-700'}`}>
        Approved</button>
        <button onClick={()=>setFilter('Not Approved')} className={`shadow-custom-sm border rounded-full px-4 py-1
          cursor-pointer text-xs ${filter ==='Not  Approved' ? 'text-primary': 'text-gray-700'}`}>
        Not Approved</button>
       </div>
      </div>
      <div className='relative h-4/5 max-w-3xl overflow-x-auto mt-4 bg-white shadow
      rounded-lg scrollbar-hide'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-xs text-gray-700 text-left uppercase'>
            <tr>
              <th scope='col' className='px-6 py-3'>Blog Title & Comment</th>
              <th scope='col' className='px-6 py-3 max-sm:hidden'>Date</th>
              <th scope='col' className='px-6 py-3 '>Action</th>
            </tr>
          </thead>
          <tbody>
            {comments.filter((comment)=>{
              if(filter==="Approved") return comment.isApproved ===true;
              return comment.isApproved ===false;
            }).map((comment,index)=> <CommentTableitem key={comment._id}
            comment={comment} index={index + 1} fetchComments={fetchComments}/>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Comments