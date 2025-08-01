const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const BlogModel = require('../model/BlogModel.js')
const CommentModel = require('../model/CommentsModel.js')
const adminModel = require('../model/adminModel.js')
const superAdminModel = require('../model/SAdminModel.js')

const adminLogin = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        const user = role==='Admin' ? await adminModel.findOne({ userEmail: email }) : await superAdminModel.findOne({ email });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        const token = jwt.sign({email: user.userEmail, role: user?.role, _id:user?._id,
             userImg: user?.profilePic, name: user?.userName, phone: user?.phoneNumber, location: user?.address }, process.env.JWT_SECRET, { expiresIn: '1d' })
        return res.status(200).json({ success: true, token, user: user.email || user.userEmail, role: user?.role, message: `Welcome ${role}`, userId: user._id, data: user })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getAllBlogsAdmin = async (req, res) => {
    try {
        const adminId = req.user._id
        const blogs = await BlogModel.find({ admin: adminId, isTrash: false, isDraft: false }).sort({ createdAt: -1 })
        console.log(blogs)
        return res.status(200).json({
            success: true,
            message: 'Admin Blogs retreived',
            data: blogs
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getAllComments = async (req, res) => {
    try {
        const comments = await CommentModel.find({}).populate("blog").sort({ createdAt: -1 })

        if(!comments) return res.status(404).json({ success: false, message: 'No data found' })

        return res.status(200).json({
            success: true,
            data: comments
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getDashboard = async (req, res) => {
    try {
        const adminId = req.user._id || req.user.id; // supports both cases
        
        const recentBlogs = await BlogModel.find({ isTrash: false, isDraft: false, isPublished: false }).sort({ createdAt: -1 }).limit(5)
        const blogs = await BlogModel.countDocuments({ admin: adminId })
        const comments = await CommentModel.countDocuments({ isApproved: true })
        const drafts = await BlogModel.countDocuments({ admin: adminId, isDraft: true, isTrash: false })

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

        const delData = await CommentModel.findByIdAndDelete(id)

        if(!delData) return res.status(404).json({ success: false, message: 'No blog found' })
        
        // delete the comments associated with the blog
        await CommentModel.deleteMany({ blog: id })
        
        return res.status(200).json({ success: true, message: 'Blog deleted successfully' })

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const approveCommentsById = async (req, res) => {
    try {
        const { id } = req.params;

        const approveCmtData = await CommentModel.findByIdAndUpdate(id, { isApproved: true })

        if(!approveCmtData) return res.status(404).json({ success: false, message: 'No comment found' })
        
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