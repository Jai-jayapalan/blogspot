const CommentModel = require('../model/CommentsModel.js');

const addComment = async (req, res) => {
    try {
        const { blog, name, content } = req.body;

        const addComment = await CommentModel.create({ blog, name, content })

        if(!addComment)  return res.status(500).json({ message: 'Failed to save data to the database'  })
        
        return res.status(201).json({
            success: true,
            message: 'Data saved to database successfully',
        })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const getBlogComments = async (req, res) => {
    try {
        const { blogId } = req.params;
        
        const comments = await CommentModel.find({ blog: blogId, isApproved: true }).sort({ createdAt: -1 })

        if(!comments) return res.status(404).json({ message: 'No comments found' })
        
        return res.status(200).json({
            success: true,
            message: 'Comments retrived successfully',
            data: comments
        })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = {
    addComment, getBlogComments
}