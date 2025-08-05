const cron = require('node-cron');
const prisma = require('../config/prismaConfig')
const transporter = require('../config/nodemailConfig.js')
const generateDraftReminderEmail = require('./emailTemplates.js');

const remindDrafts = async () => {
  try {
    const now = new Date();

    const drafts = await prisma.blog.findMany({
      where: {
        isDraft: true,
        isPublished: false
      },
      include: {
        admin: true
      }
    });

    for (const draft of drafts) {
      const created = new Date(draft.createdAt);
      const diffInDays = Math.floor((now - created) / (1000 * 60 * 60 * 24));

      if (diffInDays >= 4 && !draft.isReminderSent) {
        // Send email to SuperAdmin once
        const mailOptions = {
            from: process.env.EMAIL_FROM,
            to: 'admin@cospixaretechnologies.in',
            subject: 'New Blog Published',
            html: generateDraftReminderEmail({adminName: draft.admin.userName, blogTitle: draft.title})
        }
        const info = await transporter.sendMail(mailOptions);
        if (!info) {
            return res.status(400).json({ success: false, message: 'Error while sending OTP to email' });
        }
        await prisma.blog.update({
          where: { id: draft.id },
          data: { isReminderSent: true }
        });
        return res.status(200).json({ success: true, message: 'OTP sent to mail successfully' });
      }
    }
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || err });
  }
};

const startDraftReminderCron = () => {
  // Runs daily at 10:00 AM
  cron.schedule('0 10 * * *', remindDrafts);
  console.log('📅 Draft reminder cron scheduled for 10:00 AM daily');
};

module.exports = { startDraftReminderCron };