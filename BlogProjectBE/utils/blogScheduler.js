const cron = require('node-cron');
const BlogModel = require('../model/BlogModel');

// Scheduler logic
const publishScheduledBlogs = async () => {
  try {
    const now = new Date();

    // Find blogs that are scheduled and ready to publish
    const blogsToPublish = await BlogModel.find({
      isScheduled: true,
      isPublished: false,
      scheduledTime: { $lte: now }
    });

    for (const blog of blogsToPublish) {
      blog.isPublished = true;
      blog.isScheduled = false;
      blog.scheduledTime = null;
      await blog.save();
      console.log(`✅ Published scheduled blog: ${blog.title}`);
    }
  } catch (err) {
    console.error('❌ Error in blog scheduler:', err);
  }
};

// Run every minute
cron.schedule('* * * * *', publishScheduledBlogs);

// Export for manual/automated use
module.exports = publishScheduledBlogs;