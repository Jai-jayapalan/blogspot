const randomString = require('randomstring')
const transporter = require('../config/nodemailConfig.js')
const { generateOTPEmailTemplate } = require('../utils/genOTPTemp.js')

let otpCache2 = {
    adminEmail: '',
    generatedOTP: null,
    expiresAt: '',
};

const sendOtp = async (req, res) => {
    try {
        const { email, logInusr } = req.body
        const { IPAdd, browser, device, location, os, time } = logInusr

        if(email !== process.env.ADMIN_EMAIL)  return res.status(401).json({ message: 'Admin email is wrong' })

        // otp sending
        const generateOTP = randomString.generate({ length: 6, charset: 'numeric' })
        otpCache2 = { generatedOTP: generateOTP, expiresAt: Date.now() + 5*60*1000, adminEmail: process.env.ADMIN_EMAIL }

        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: email,
            subject: 'OTP Verification',
            html: generateOTPEmailTemplate({ otp:generateOTP, email,
                datetime: time, ipAddress: IPAdd, location:location, userAgent: device, browser: browser, os: os })
        }

        const info = await transporter.sendMail(mailOptions)

        if(!info) return res.status(400).json({ success: false, message: 'error while sending OTP to email' })
        
        return res.status(200).json({ success: true, message: 'OTP sent to mail successfully' })
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message || error })
    }
}

const verifyOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const { adminEmail, generatedOTP, expiresAt } = otpCache2;

        if(!otp) return res.status(400).json({ success: false, message: 'Email and OTP are required' });

        if (Date.now() > expiresAt) return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });

        if (adminEmail !== email) return res.status(400).json({ success: false, message: 'Email not found. Please request an OTP first.' });

        if (generatedOTP === otp) {
            return res.status(200).json({ success: true, message: 'OTP verified successfully!' });
        } else {
            return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: error?.message || error })
    }
}

module.exports = {
    sendOtp, verifyOtp
}