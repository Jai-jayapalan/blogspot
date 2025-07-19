const express = require('express')

const { adminLogin, approveCommentsById, deleteCommentsById,
    getAllBlogsAdmin, getAllComments, getDashboard
 } = require('../controller/adminController.js')
const authMiddleware = require('../middleware/authMiddleware.js')

const adminRoutes = express.Router()

adminRoutes.post('/login', adminLogin)

adminRoutes.get('/comments', authMiddleware, getAllComments)
adminRoutes.get('/blogs', authMiddleware, getAllBlogsAdmin)
adminRoutes.delete('/delComment/:id', authMiddleware, deleteCommentsById)
adminRoutes.put('/approveComment/:id', authMiddleware, approveCommentsById)
adminRoutes.get('/dashboard', authMiddleware, getDashboard)

module.exports = adminRoutes