const BlogModel = require('../model/BlogModel');
const AdminModel = require('../model/adminModel');
const mongoose = require('mongoose');

// Get total views by month
const getViewsPerMonth = async (req, res) => {
  try {
    const result = await BlogModel.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalViews: { $sum: "$views" }
        }
      },
      {
        $sort: { "_id": 1 }
      }
    ]);

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Pie chart: blogs per admin
const getAdminBlogStats = async (req, res) => {
  try {
    const result = await BlogModel.aggregate([
      {
        $group: {
          _id: "$admin",
          blogCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "admincredentials", // This must match your collection name
          localField: "_id",
          foreignField: "_id",
          as: "adminDetails"
        }
      },
      {
        $unwind: "$adminDetails"
      },
      {
        $project: {
          _id: 0,
          adminName: {
            $cond: [
              { $ifNull: ["$adminDetails.userName", false] },
              "$adminDetails.userName",
              "$adminDetails.userEmail"
            ]
          },
          blogCount: 1
        }
      }
    ]);

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Vertical bar chart: yearly views per admin
const getLoggedInAdminViewsPerYear = async (req, res) => {
  try {
    const adminId = req.user._id || req.user.id; // supports both cases

    const result = await BlogModel.aggregate([
      {
        $match: {
          admin: new mongoose.Types.ObjectId(adminId)
        }
      },
      {
        $group: {
          _id: { $month: "$createdAt" },
          totalViews: { $sum: "$views" }
        }
      },
      {
        $sort: { "_id": 1 }
      }
    ]);

    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getViewsPerMonth,
  getAdminBlogStats,
  getAdminViewsPerYear: getLoggedInAdminViewsPerYear
};