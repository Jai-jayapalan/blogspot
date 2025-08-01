const mongoose = require('mongoose')

const BlogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subTitle: { type: String },
    description: { type: String, required: true },
    category: { type: String, required: true },
    categorySlug: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    views: { type: Number, default: 0 },
    theme: { type: String, default: 'theme-light' },
    image: { type: String, },
    imageAlt: { type: String, required: false },
    isScheduled: { type: Boolean, default: false },
    scheduledTime: { type: Date, default: null },
    faqs: [
        {
            question: {
                type: String,
                required: true
            },
            answer: {
                type: String,
                required: true
            }
        }
    ],
    isPublished: { type: Boolean },
    isDraft: { type: Boolean, default: false },
    isTrash: { type: Boolean, default: false },
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'adminCredential',
        required: true
    }
}, { timestamps: true })

BlogSchema.index({ categorySlug: 1, slug: 1 }, { unique: true })

const BlogModel = mongoose.model('blogmodel', BlogSchema)

module.exports = BlogModel