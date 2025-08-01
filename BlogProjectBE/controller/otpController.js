const randomString = require('randomstring')
const transporter = require('../config/nodemailConfig.js')
const { generateOTPEmailTemplate } = require('../utils/genOTPTemp.js')
const adminModel = require('../model/adminModel.js')
const superAdminModel = require('../model/SAdminModel.js')

let otpCache2 = {
    adminEmail: '',
    generatedOTP: null,
    expiresAt: '',
};

const sendOtp = async (req, res) => {
    try {
        const { email, logInusr, role } = req.body
        const { IPAdd, browser, device, location, os, Date:Dates, Time:Times } = logInusr

        const user = role ==='Admin' ? await adminModel.findOne({ userEmail: email }) : await superAdminModel.findOne({ email });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        // otp sending
        const generateOTP = randomString.generate({ length: 6, charset: 'numeric' })
        otpCache2 = { generatedOTP: generateOTP, expiresAt: Date.now() + 5*60*1000, adminEmail: role=='Admin' ? user?.userEmail : user?.email }

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: email,
            subject: 'OTP Verification',
            html: generateOTPEmailTemplate({ otp:generateOTP, email,
                ipAddress: IPAdd, location:location, userAgent: device, browser: browser, os: os, currdate: Dates, currTime:Times })
        }

        const info = await transporter.sendMail(mailOptions);

        if(!info) return res.status(400).json({ success: false, message: 'error while sending OTP to email' })
        
        return res.status(200).json({ success: true, message: 'OTP sent to mail successfully' })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message || error })
    }
}

const verifyOtp = async (req, res) => {
    try {
        const { email, otp, role } = req.body;
        const { adminEmail, generatedOTP, expiresAt } = otpCache2;

        const user = role ==='Admin' ? await adminModel.findOne({ userEmail: email }) : await superAdminModel.findOne({ email: email });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Unauthorized: Invalid credentials' });
        }

        if(!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP are required' });

        if (Date.now() > expiresAt) return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });

        if (adminEmail !== email) return res.status(400).json({ success: false, message: 'Email not found. Please request an OTP first.' });

        if (generatedOTP === otp) {
            return res.status(200).json({ success: true, message: 'OTP verified successfully!' });
        } else {
            return res.status(400).json({ success: false, message: 'Invalid OTP. Please try again.' });
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message || error })
    }
}

module.exports = {
    sendOtp, verifyOtp
}