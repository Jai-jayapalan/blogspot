const express = require('express')
const upload = require('../middleware/multerMiddleware.js')
const authMiddleware = require('../middleware/authMiddleware.js')

const BlogRoutes = express.Router()
const { getAllBlog, getBlogbyId, addBlog, deleteBlogbyId, togglePublish, 
    generateContent, subscribeForNewBlog, unsubscribeFromBlog } = require('../controller/blogController.js')
const { addComment, getBlogComments } = require('../controller/commentController.js')

// blog routes
BlogRoutes.post('/addBlog', upload.single('image'), authMiddleware, addBlog)
BlogRoutes.get('/allBlogs', getAllBlog)
BlogRoutes.get('/singleBlog/:blogId', getBlogbyId)
BlogRoutes.delete('/del/:delBlog', authMiddleware, deleteBlogbyId)
BlogRoutes.put('/toggle-publish/:id', authMiddleware, togglePublish)
BlogRoutes.post('/generateContent', authMiddleware, generateContent )

// comments routes
BlogRoutes.get('/getComments/:blogId', getBlogComments)
BlogRoutes.post('/addComment', addComment)

// subscribe routes
BlogRoutes.post('/subscribe', subscribeForNewBlog)
BlogRoutes.post('/unsubscribe', unsubscribeFromBlog)

module.exports = BlogRoutes