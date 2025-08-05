const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const prisma = require('../config/prismaConfig.js')

const adminLogin = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        const user = role==='Admin' ? await prisma.admin.findUnique({ where: { userEmail: email } }) : await prisma.superAdmin.findUnique({ where: { email: email } });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        const token = jwt.sign({email: user.userEmail, role: user?.role, _id:user?.id,
             userImg: user?.profilePic, name: user?.userName, phone: user?.phoneNumber, location: user?.address }, process.env.JWT_SECRET, { expiresIn: '1d' })
        return res.status(200).json({ success: true, token, user: user.email || user.userEmail, role: user?.role, message: `Welcome ${role}`, userId: user._id, data: user })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getAllBlogsAdmin = async (req, res) => {
    try {
        const adminId = req.user._id || req.user.id
        const blogs = await prisma.blog.findMany({ where: { adminId: adminId, isTrash: false, isDraft: false }, orderBy: { createdAt: 'desc' } })
        return res.status(200).json({
            success: true,
            message: 'Admin Blogs retrieved',
            data: blogs
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getAllComments = async (req, res) => {
    try {
        const comments = await prisma.comment.findMany({
            include: { blog: true },
            orderBy: { createdAt: 'desc' }
        })

        if(!comments || comments.length === 0) return res.status(200).json({ success: true, message: 'No comments' })

        return res.status(200).json({
            success: true,
            message: 'comments retrieved successfully',
            data: comments
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getDashboard = async (req, res) => {
    try {
        const adminId = req.user._id || req.user.id; // supports both cases
        
        const recentBlogs = await prisma.blog.findMany({
            where: { isTrash: false, isDraft: false, isPublished: true },
            orderBy: { createdAt: 'desc' },
            take: 5,
        });
        const blogs = await prisma.blog.count({ where: { adminId: Number(adminId) } });
        const comments = await prisma.comment.count({ where: { isApproved: true } });
        const drafts = await prisma.blog.count({ where: { adminId: Number(adminId), isDraft: true, isTrash: false } });

        const dashboardData = {
            blogs, comments, drafts, recentBlogs
        }
        return res.status(200).json({ success: true, data: dashboardData })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const deleteCommentsById = async (req, res) => {
    try {
        const { id } = req.params;

        const delData = await prisma.comment.delete({ where: { id: Number(id) } })
        
        return res.status(200).json({ success: true, message: 'Comment deleted successfully' })

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const approveCommentsById = async (req, res) => {
    try {
        const { id } = req.params;

        const approveCmtData = await prisma.comment.update({
            where: { id: Number(id) },
            data: { isApproved: true },
        });
        
        return res.status(200).json({ success: true, message: 'Comment approved successfully' })

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = {
    adminLogin, getAllBlogsAdmin, 
    getAllComments, getDashboard,
    deleteCommentsById, approveCommentsById,
}