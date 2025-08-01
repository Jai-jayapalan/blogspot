const fs = require('fs')
const mongoose = require('mongoose')
const slugify = require('slugify')
const ImagekitConfig = require('../config/ImagekitConfig.js')
const GeminiConfig = require('../config/GeminiConfig.js')

const BlogModel = require('../model/BlogModel.js')
const AdminModel = require('../model/adminModel.js')
const CommentModel = require('../model/CommentsModel.js')
const SubscribeModel = require('../model/subscribeModel.js')
const transporter = require('../config/nodemailConfig.js')

const addBlog = async (req, res) => {
    try {
        const { title, subtitle, description, category, isPublished, faqs } = JSON.parse(req.body.blog);
        const adminId = req.user._id
        const imageFile = req.file;
        console.log(JSON.parse(req.body.blog))
        console.log("crossed 1st step")

        const categorySlug = slugify(category, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
        const slug = slugify(title, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });
        console.log("crossed 2nd step")

        if(!title || !description || !category || !imageFile)   return res.status(400).json({ success: false, message: 'Missing reqiured fields' })
        console.log("crossed 3rd step")
        const fileBuffer = fs.readFileSync(imageFile.path)
        console.log("crossed 4th step")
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
                { quality: 'auto:low' },       // compresses more than 'auto'
                { format: 'webp' },            // highly compressed modern format
                { width: 1280 },               // limit width
                { progressive: true }          // for JPEG (makes large images load gradually)
            ]
        })
        console.log("crossed 5th step")

        const image = optimizedImageUrl;
        const imageAlt = imageFile.originalname;

        const newData = await BlogModel.create({
            title: title, subTitle: subtitle, description: description,
            category: category, categorySlug: categorySlug, slug: slug,
            image: image, imageAlt: imageAlt, faqs: faqs,
            isPublished: isPublished, admin: adminId
        })
        console.log('saved data to db')
        if(!newData) {
            return res.status(400).json({ success: false, message: 'Failed to save data in database' })
        }

        return res.status(201).json({
            success: true,
            message: 'Blog added successfull to the database',
        })
    } catch (error) {
        console.error("Error adding blog:", error)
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

const getBlogBySlug = async (req, res) => {
    try {
        const { category, slug } = req.params;

        // Find and increment views in one query
        const blog = await BlogModel.findOneAndUpdate(
            { categorySlug: category, slug: slug },
            { $inc: { views: 1 } },
            { new: true }
        );

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        return res.status(200).json({
            success: true,
            message: 'Blog retrieved successfully',
            data: blog
        });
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

        // const { title, description, categorySlug, slug } = blog
        
        const wasPublished = blog.isPublished;
        blog.isPublished = !blog.isPublished;
        await blog.save()

        // // send email only if blog is published
        // if(!wasPublished && blog.isPublished) {
        //     const subscribers = await SubscribeModel.find({});
        //     const emails = subscribers.map(sub => sub.email);
            
        //     const mailOptions = {
        //         from: process.env.EMAIL_FROM,
        //         subject: 'New Blog Published',
        //         html: generateNewBlogEmail({ blogTitle: title, blogSummary: description, categorySlug: categorySlug, slug: slug })
        //     }

        //     await Promise.all(
        //         emails.map( async (email) => {
        //             await transporter.sendMail({ ...mailOptions, to: email })
        //         })
        //     )
        // }

        return res.status(200).json({ success: true, message: 'Blog status updated' })

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

const generateContent = async (req, res) => {
    try {
        const content = await GeminiConfig('Generate a strong random password, dont add extra words like here is the random password')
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

const saveDraftBlog = async (req, res) => {
  try {
    const {
      blogId,
      title,
      subtitle,
      description,
      category,
      isPublished,
      isScheduled,
      scheduledTime,
      faqs,
    } = JSON.parse(req.body.blog);

    const adminId = req.user._id;
    const imageFile = req.file;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields',
      });
    }

    let slug = slugify(title, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g,
    });

    let categorySlug = slugify(category, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g,
    });

    let image = '';
    let imageAlt = '';

    if (imageFile) {
      const fileBuffer = fs.readFileSync(imageFile.path);

      const responsefromImagekit = await ImagekitConfig.upload({
        file: fileBuffer,
        fileName: imageFile.originalname,
        folder: '/blogs/drafts',
      });

      image = ImagekitConfig.url({
        path: responsefromImagekit.filePath,
        transformation: [
          { quality: 'auto:low' },
          { format: 'webp' },
          { width: 1280 },
          { progressive: true },
        ],
      });

      imageAlt = imageFile.originalname;
    }

    const draftData = {
      title,
      subTitle: subtitle,
      description,
      category,
      categorySlug,
      slug,
      isPublished: false,
      isScheduled: isScheduled || false,
      scheduledTime: isScheduled ? scheduledTime : null,
      faqs,
      isDraft: true,
      admin: adminId,
      isTrash: false
    };

    // Add image only if uploaded
    if (image) {
      draftData.image = image;
      draftData.imageAlt = imageAlt;
    }

    let draft;
    if (blogId) {
      draft = await BlogModel.findOneAndUpdate(
        { _id: blogId, admin: adminId },
        draftData,
        { new: true }
      );
    } else {
      draft = await BlogModel.create(draftData);
    }

    return res.status(200).json({
      success: true,
      message: 'Draft saved successfully',
      blogId: draft._id,
    });
  } catch (error) {
    console.error("Error saving draft:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getUserDrafts = async (req, res) => {
  try {
    const authorId = req.user._id || req.user.id;

    const drafts = await BlogModel.find({ admin: authorId, isDraft: true, isTrash: false });

    return res.status(200).json({ success: true, message: "Retrived successfully", data: drafts });
  } catch (err) {
    return res.status(500).json({ success: true, error: 'Failed to get drafts' });
  }
};

// Move a blog to trash
const MoveToTrash = async (req, res) => {
  try {
    const { id } = req.params;
    const adminId = req.user._id || req.user.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid blog ID' });
    }

    // Fetch the blog (single doc)
    const blog = await BlogModel.findOne({ _id: id, admin: adminId });
    if (!blog) {
      return res.status(404).json({ success: false, message: 'No blog found' });
    }

    // Optional: Check ownership
    if (String(blog.admin) !== String(adminId)) {
      return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    // Update trash status
    if(!blog.isTrash) {
      // move to trash
      blog.isTrash = true;
      blog.isDraft = false;
      blog.isPublished = false;
    } else {
      // restore from trash
      blog.isTrash = false;
      blog.isDraft = true;
      blog.isPublished = false;
    }
    await blog.save();

    return res.status(200).json({ success: true, message: blog.isTrash ? 'Blog moved to trash' : 'Blog restored from trash', });
  } catch (error) {
    return res.status(500).json({ success: false, message: error?.message || error });
  }
};

// Get all trashed blogs
const getRetriveFromTrash = async (req, res) => {
  try {
    const adminId = req.user._id || req.user.id;

    const getAllBlogFromTrash = await BlogModel.find({ isTrash: true, admin: adminId });

    if (!getAllBlogFromTrash || getAllBlogFromTrash.length === 0) {
      return res.status(404).json({ success: false, message: 'No trashed blogs found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Successfully retrieved trashed blogs',
      data: getAllBlogFromTrash
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error?.message || error });
  }
};

const getAuthorName = async (req, res) => {
  try {
    const blogId = req.params.blogId;
    // chk blog is exists?
    const blog = await BlogModel.findById({ _id: blogId })
    if(!blog) return res.status(404).json({ success: true, message: 'No blog Found' })
    
    // chk admin
    const adminData = await AdminModel.findOne({ _id: blog.admin })
    if(!adminData) return res.status(404).json({ success: true, message: "No admin Found" })
    
    return res.status(200).json({ success: true, data: adminData.userName })

  } catch (error) {
    return res.status(500).json({ success: false, message: "Something went wrong" })
  }
}

module.exports = {
    addBlog, getAllBlog, 
    deleteBlogbyId,
    togglePublish, generateContent,
    subscribeForNewBlog,
    getBlogbyId, getBlogBySlug, getUserDrafts, saveDraftBlog,
    MoveToTrash, getRetriveFromTrash, getAuthorName
}