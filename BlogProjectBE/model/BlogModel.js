const mongoose = require('mongoose')
const slugify = require('slugify')

const BlogSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    subTitle: {
        type: String
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    categorySlug: {
        type: String,
        required: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    image: {
        type: String,
    },
    isPublished: {
        type: Boolean
    }
}, { timestamps: true })

BlogSchema.index({ categorySlug: 1, slug: 1 }, { unique: true })

const BlogModel = mongoose.model('blogmodel',BlogSchema)

module.exports = BlogModel