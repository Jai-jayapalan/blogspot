const fs = require('fs')
const mongoose = require('mongoose')
const ImagekitConfig = require('../config/ImagekitConfig.js')
const GeminiConfig = require('../config/GeminiConfig.js')

const BlogModel = require('../model/BlogModel.js')
const CommentModel = require('../model/CommentsModel.js')

const addBlog = async (req, res) => {
    try {
        const { title, subtitle, description, category, isPublished } = JSON.parse(req.body.blog);
        const imageFile = req.file;

        if(!title || !description || !category || !imageFile)   return res.status(400).json({ success: false, message: 'Missing reqiured fields' })
        
        const fileBuffer = fs.readFileSync(imageFile.path)

        // upload Image to imagekit
        const responsefromImagekit = await ImagekitConfig.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/blogs'
        })

        // optimize Image via imagekit
        const optimizedImageUrl = ImagekitConfig.url({
            path: responsefromImagekit.filePath,
            transformation: [
                { quality: 'auto' },
                { format: 'webp' },
                { width: '1280' }
            ]
        })

        const image = optimizedImageUrl;

        const newData = await BlogModel.create({ title, subtitle, description, category, image, isPublished })
        if(!newData) {
            return res.status(400).json({ success: false, message: 'Failed to save data in database' })
        }

        return res.status(201).json({
            success: true,
            message: 'Blog added successfull to the database',
            data: newData
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const getAllBlog = async (req, res) => {
    try {
        const blogs = await BlogModel.find({ isPublished: true })

        if(blogs.lenght === 0) {
            return res.status(200).json({ 
                success: true,
                message: 'No blog posts found',
                totalData: 0,
                data: []
            })
        }

        return res.status(200).json({
            success: true,
            totalData: blogs.length,
            message: 'All blogs retrieved successfully',
            data: blogs
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const getBlogbyId = async (req, res) => {
    try {
        const { blogId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(blogId)) {
            return res.status(400).json({ message: 'Invalid blog ID' });
        }

        const blog = await BlogModel.findById(blogId)

        if(!blog) {
            return res.status(404).json({ message: 'Blog not found' })
        }

        return res.status(200).json({
            success: true,
            message: 'Blog retrieved successfully',
            data: blog
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const deleteBlogbyId = async (req, res) => {
    try {
        const { delBlog } = req.params;

        if (!mongoose.Types.ObjectId.isValid(delBlog)) {
            return res.status(400).json({ message: 'Invalid blog ID' });
        }

        const blog = await BlogModel.findByIdAndDelete(delBlog)

        if (!blog) {
            return res.status(404).json({ success: false, message: 'Blog not found for deletion' });
        }
        
        // del all comments associated with blog
        await CommentModel.deleteMany({ blog: delBlog })

        return res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
        })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const togglePublish = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid blog ID' });
        }

        const blog = await BlogModel.findById(id)

        if(!blog) return res.status(404).json({ message: 'Blog not found' })
        
        blog.isPublished = !blog.isPublished;
        const updatedToggle = await blog.save()

        return res.status(200).json({ success: true, message: 'Blog status updated' })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const generateContent = async (req, res) => {
    try {
        const { prompt } = req.body;
        const content = await GeminiConfig(prompt + ' Generate comment for this blog title in simple text format with just 2 lines')
        return res.status(200).json({ success: true, data: content })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = {
    addBlog, getAllBlog, 
    getBlogbyId, deleteBlogbyId,
    togglePublish, generateContent
}