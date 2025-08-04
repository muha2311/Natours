const nodemailer = require('nodemailer');

const sendMail = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: 587,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Define mail options
  const mailOptions = {
    from: 'Mohammed Ayman <admin@gmail.com>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    // html
  };
  // Send the email
  await transporter.sendMail(mailOptions);
};

module.exports = sendMail;
