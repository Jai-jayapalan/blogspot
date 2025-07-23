const jwt = require('jsonwebtoken')
const BlogModel = require('../model/BlogModel.js')
const CommentModel = require('../model/CommentsModel.js')

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        if(email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASS){
            return res.status(401).json({ message: 'Unauthorized: Invalid credentials' })
        }

        const token = jwt.sign({email}, process.env.JWT_SECRET, { expiresIn: '1h' })
        return res.status(200).json({ success: true, token, user: email })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const getAllBlogsAdmin = async (req, res) => {
    try {
        const blogs = await BlogModel.find({}).sort({ createdAt: -1 })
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
        const recentBlogs = await BlogModel.find({}).sort({ createdAt: -1 }).limit(5)
        const blogs = await BlogModel.countDocuments()
        const comments = await CommentModel.countDocuments({ isApproved: true })
        const drafts = await BlogModel.countDocuments({ isPublished: false })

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
    deleteCommentsById, approveCommentsById
}