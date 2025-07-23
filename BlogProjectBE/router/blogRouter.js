const express = require('express')
const upload = require('../middleware/multerMiddleware.js')
const authMiddleware = require('../middleware/authMiddleware.js')

const BlogRoutes = express.Router()
const { getAllBlog, addBlog, deleteBlogbyId, 
    generateContent, subscribeForNewBlog, unsubscribeFromBlog, 
    togglePublish, getBlogbyId, getBlogBySlug} = require('../controller/blogController.js')
const { addComment, getBlogComments } = require('../controller/commentController.js')

// blog routes
BlogRoutes.post('/addBlog', upload.single('image'), authMiddleware, addBlog)
BlogRoutes.get('/getBlog/:blogId', authMiddleware, getBlogbyId)
BlogRoutes.delete('/del/:delBlog', authMiddleware, deleteBlogbyId)
BlogRoutes.put('/toggle-publish/:id', authMiddleware, togglePublish)
BlogRoutes.post('/generateContent', authMiddleware, generateContent )

BlogRoutes.get('/allBlogs', getAllBlog)
BlogRoutes.get('/blogBySlug/:category/:slug', getBlogBySlug)

// comments routes
BlogRoutes.get('/getComments/:blogId', getBlogComments)
BlogRoutes.post('/addComment', addComment)

// subscribe routes
BlogRoutes.post('/subscribe', subscribeForNewBlog)
BlogRoutes.post('/unsubscribe', unsubscribeFromBlog)

module.exports = BlogRoutes