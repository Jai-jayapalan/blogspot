const mongoose = require('mongoose')

const AdminSchema = mongoose.Schema({
    userEmail: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    userName: {
        type: String,
        required: false
    },
    profilePic: {
        type: String,
        required: false
    },
    address: {
        type: String,
        required: false
    },
    phoneNumber: {
        type: String,
        required: false
    },
    role: {
        type: String,
        default: 'Admin'
    }
})

const AdminModel = mongoose.model('adminCredential', AdminSchema)

module.exports = AdminModel;