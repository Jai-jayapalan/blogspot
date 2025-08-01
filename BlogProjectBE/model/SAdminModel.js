const mongoose = require('mongoose');

const superAdminSchema = new mongoose.Schema({
    email: {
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
    role: {
        type: String,
        default: 'superAdmin'
    }
});

const SuperAdminModel = mongoose.model('superAdmin', superAdminSchema);

module.exports = SuperAdminModel;