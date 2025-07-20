const fs = require('fs')
const mongoose = require('mongoose')
const ImagekitConfig = require('../config/ImagekitConfig.js')
const GeminiConfig = require('../config/GeminiConfig.js')

const BlogModel = require('../model/BlogModel.js')
const CommentModel = require('../model/CommentsModel.js')
const SubscribeModel = require('../model/subscribeModel.js')
const transporter = require('../config/nodemailConfig.js')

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
        
        const wasPublished = blog.isPublished;
        blog.isPublished = !blog.isPublished;
        await blog.save()

        // send email only if blog is published
        if(!wasPublished && blog.isPublished) {
            const subscribers = await SubscribeModel.find({});
            const emails = subscribers.map(sub => sub.email);
            
            const mailOptions = {
                from: process.env.EMAIL_FROM,
                subject: 'New Blog Published',
                html: generateNewBlogEmail({})
            }

            const info = await Promise.all(
                emails.map( async (email) => {
                    await transporter.sendMail({ ...mailOptions, to: email })
                })
            )
            console.log("Email sent successfully to all subscribers", info)
        }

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

const subscribeForNewBlog = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ success: false, message: 'Email is required' });
        }

        // check if email is already subscribed
        const existingSubEmail = await SubscribeModel.findOne({ email });
        if (existingSubEmail) {
            return res.status(400).json({ success: false, message: 'Email already subscribed' });
        } else {
            // create new subscription
            await SubscribeModel.create({ email });
        }

        return res.status(200).json({ success: true, message: 'Subscribed successfully' });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

const unsubscribeFromBlog = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ success: false, message: 'Email is required' });
        }

        // check if email exists
        const existingSubEmail = await SubscribeModel.findOne({ email });
        if (!existingSubEmail) {
            return res.status(404).json({ success: false, message: 'Email not found' });
        }

        // delete subscription
        await SubscribeModel.deleteOne({ email });

        return res.status(200).json({ success: true, message: 'Unsubscribed successfully' });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message })
    }
}

module.exports = {
    addBlog, getAllBlog, 
    getBlogbyId, deleteBlogbyId,
    togglePublish, generateContent,
    subscribeForNewBlog, unsubscribeFromBlog
}