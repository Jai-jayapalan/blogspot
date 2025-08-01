const bcrypt = require('bcrypt')
const fs = require('fs')
const ImagekitConfig = require('../config/ImagekitConfig.js')

const BlogModel = require('../model/BlogModel')
const AdminModel = require('../model/adminModel.js')
const superAdminModel = require('../model/SAdminModel')
const CommentModel = require('../model/CommentsModel')

const getBlogsById = async (req, res) => {
    try {
        const { adminId } = req.params;

        // chk the admin exists?
        const existingAdmin = await AdminModel.findById(adminId)
        if(!existingAdmin) return res.status(404).json({ success: false, message: 'Admin not found' })

        const blogs = await BlogModel.find({ admin: adminId }).populate('admin','userEmail')
        if(blogs.length==0) return res.status(200).json({ success: true, message: 'No blogs posted' })

        return res.status(200).json({ success: true, message: 'Blogs retrieved successfully', data: blogs })

    } catch (error) {
        return res.status(500).json({ success: false, message: error || error?.message || 'Failed to fetch their data' })
    }
}

const getDashboard = async (req, res) => {
    try {
        const recentBlogs = await BlogModel.find({}).sort({ createdAt: -1 }).limit(5)
        const blogs = await BlogModel.countDocuments()
        const comments = await CommentModel.countDocuments({ isApproved: true })
        const unApprovedComments = await CommentModel.countDocuments({ isApproved: false })
        const drafts = await BlogModel.countDocuments({ isPublished: false })

        const dashboardData = {
            blogs, comments, drafts, recentBlogs, unApprovedComments
        }

        return res.status(200).json({ success: true, data: dashboardData })

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const createAdmin = async (req, res) => {
    try {
        const { name, email, password, address, phone } = JSON.parse(req.body.AdminData)
        const imageFile = req.file;

        if(!email || !password) return res.status(300).json({ success: false, message: 'Email or password field is missing, please fill it out' })
        // chk exiting user
        const exitingUsr = await AdminModel.findOne({ userEmail: email })
        if(exitingUsr) return res.status(200).json({ success: false, message: 'user already present' })
        // hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const fileBuffer = fs.readFileSync(imageFile.path)
        // upload Image to imagekit
        const responsefromImagekit = await ImagekitConfig.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/adminProfile'
        })

        // optimize Image via imagekit
        const optimizedImageUrl = ImagekitConfig.url({
            path: responsefromImagekit.filePath,
            transformation: [
                { quality: 'auto:low' },       // compresses more than 'auto'
                { format: 'webp' },            // highly compressed modern format
                { width: 1280 },               // limit width
                { progressive: true }          // for JPEG (makes large images load gradually)
            ]
        })
        const image = optimizedImageUrl;

        // create a new user
        await AdminModel.create({ userEmail: email, password: hashedPassword, userName: name, 
            address: address, phoneNumber: phone, profilePic: image })
        return res.status(200).json({ success: true, message: 'new admin created successfully' })
    } catch (error) {
        console.log(error || error?.message)
        return res.status(500).json({ success: false, message: error || error?.message || 'something went wrong' })
    }
}

const createSuperAdmin = async (req, res) => {
    try {
        const { email, password, SuperadminName } = req.body;
        if(!email || !password) return res.status(300).json({ success: false, message: 'Email or password field is missing, please fill it out' })
        
        // chk exiting user
        const exitingUsr = await superAdminModel.findOne({ email: email })
        if(exitingUsr) return res.status(200).json({ success: false, message: 'user already present' })

        // hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create a new user
        await superAdminModel.create({ email: email, password: hashedPassword, userName: SuperadminName })

        return res.status(200).json({ success: true, message: 'new Super admin created successfully' })
        
    } catch (error) {
        return res.status(500).json({ success: false, message: error || error?.message || 'something went wrong' })
    }
}

const deleteAdminById = async (req, res) => {
    try {
        const { adminId } = req.params;
        if(!adminId || adminId == undefined) return res.status(300).json({ success: false, message: 'Admin Id is not present' })
        
        // chk the admin exists?
        const existingAdmin = await AdminModel.findById(adminId)
        if(!existingAdmin) return res.status(404).json({ success: false, message: 'Admin not found' })
        
        const deleteAdmin = await AdminModel.findByIdAndDelete(adminId)
        const { userName } = deleteAdmin

        return res.status(200).json({ success: true, message: `Successfully deleted admin ${userName}` })
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to delete admin' })
    }
}

const updateAdminProfile = async (req, res) => {
    try {
        const { adminId } = req.params;
        const { email, password, adminName } = req.body;
        
        // chk the id is exists?
        const existingAdmin = await AdminModel.findById(adminId)
        if(!existingAdmin) return res.status(404).json({ success: false, message: 'Admin not found' })

        const updateFields = {};

        if (email) updateFields.userEmail = email;
        if (adminName) updateFields.adminName = adminName;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            updateFields.password = hashedPassword;
        }

        await AdminModel.findByIdAndUpdate(adminId, updateFields, { new: true })
        return res.status(200).json({ success: true, message: 'Data updated successfully' })
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to delete admin' })
    }
}

const getAllAdminProfiles = async (req, res) => {
    try {
        const getAdmins = await AdminModel.find({})

        if(getAdmins.length == 0) return res.status(200).json({ success: true, message: 'No admin present' })
        
        return res.status(200).json({ success: true, message: 'Data retrieved successfully', data: getAdmins })
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Something went wrong while retrieving Admin data from db' })
    }
}

const TransferBlogOwnership = async (req, res) => {
    try {
        const { fromAdminEmail, toAdminEmail, blogId } = req.body
        
        if(!fromAdminEmail || !toAdminEmail) return res.status(400).json({ success: false, message: 'Both fromAdminId and toAdminId are required.' })
        
        // chk both admin's id
        const fromAdmin = await AdminModel.findOne({ userEmail: fromAdminEmail })
        const toAdmin = await AdminModel.findOne({ userEmail: toAdminEmail })

        if (!fromAdmin || !toAdmin) {
            return res.status(404).json({ message: 'One or both admin accounts not found.' });
        }

        const blog = await BlogModel.findById(blogId);

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found.' });
        }

        // Ensure the blog actually belongs to the fromAdmin
        if (blog.admin.toString() !== fromAdmin._id.toString()) {
        return res.status(403).json({
            success: false,
            message: 'This blog does not belong to the specified fromAdmin.',
        });
        }

        // Transfer ownership to the new admin
        blog.admin = toAdmin._id;
        await blog.save();

        return res.status(200).json({
            success: true,
            message: 'Blog successfully transferred to another admin.',
        });

    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error while transfering Data' })
    }
}

module.exports = {
    getBlogsById, createAdmin,
    deleteAdminById, updateAdminProfile,
    getAllAdminProfiles, TransferBlogOwnership,
    createSuperAdmin, getDashboard
}