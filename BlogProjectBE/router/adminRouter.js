const express = require('express')

const { adminLogin, approveCommentsById, deleteCommentsById,
    getAllBlogsAdmin, getAllComments, getDashboard
 } = require('../controller/adminController.js')
const { getAdminViewsPerYear } = require('../controller/stats_controller.js')

const { AdminAuth, authorizeRoles } = require('../middleware/authMiddleware.js')

const adminRoutes = express.Router()

adminRoutes.post('/login', adminLogin)

adminRoutes.get('/dashboard', AdminAuth, getDashboard)
adminRoutes.get('/stats-per-year', AdminAuth, getAdminViewsPerYear)
adminRoutes.get('/comments', authorizeRoles('Admin', 'superAdmin') ,getAllComments)
adminRoutes.get('/blogs', AdminAuth, getAllBlogsAdmin)

adminRoutes.delete('/delComment/:id', AdminAuth, deleteCommentsById)
adminRoutes.put('/approveComment/:id', AdminAuth, approveCommentsById)

module.exports = adminRoutes;