const express = require('express');
const upload = require('../middleware/multerMiddleware.js')
const {
  getBlogsById,
  createAdmin,
  deleteAdminById,
  updateAdminProfile,
  getAllAdminProfiles, TransferBlogOwnership,
  createSuperAdmin, getDashboard
} = require('../controller/SAdminController');
const { getAdminBlogStats, getViewsPerMonth } = require('../controller/stats_controller.js')
const { SuperAdminAuth } = require('../middleware/authMiddleware.js')

const SuperRouter = express.Router();

// get admin's Data
SuperRouter.get('/admins', SuperAdminAuth, getAllAdminProfiles);
SuperRouter.get('/admin/:adminId/blogs', SuperAdminAuth, getBlogsById);
SuperRouter.get('/stats/views-per-month', SuperAdminAuth, getViewsPerMonth)
SuperRouter.get('/stats/admin-blog-stats', SuperAdminAuth, getAdminBlogStats)

// get dashboard datas
SuperRouter.get('/getDashboard', SuperAdminAuth, getDashboard)

// modify the admin
SuperRouter.post('/createSadmin', createSuperAdmin)
SuperRouter.post('/admin/create', upload.single('image'), SuperAdminAuth , createAdmin);

// Transfer blog ownership
SuperRouter.put('/admin/transfer-blog', SuperAdminAuth, TransferBlogOwnership);

SuperRouter.put('/admin/:adminId', SuperAdminAuth, updateAdminProfile);
SuperRouter.delete('/admin/:adminId', SuperAdminAuth, deleteAdminById);

module.exports = SuperRouter;