require('dotenv').config();
const nodemailer = require('nodemailer');


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.APP_PASSWORD
    }
});

async function sendMail(to, subject, html) {
    try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to,
      subject,
      html
    });

    console.log(`Email sent: ${info}`);
  } catch (error) {
    console.error("Error sending email:", error);
  }
}

module.exports = { sendMail };
