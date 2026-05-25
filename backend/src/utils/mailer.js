import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

transporter.verify((error, success) => {
  if(error){
    console.log("mailer error:", error)
  } else {
    console.log(" mail server is ready to send emails")
  }
});

export const sendMail = async(to, subject, html) => {
  try{
    const info = await transporter.sendMail({
      from: `"vamsi" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    })

    console.log("message sent", info.messageId);
  } catch (e) {
    console.log("error sending mail", e)
  }
}

export default transporter;


/*

export const sendEmail = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: 'Your OTP Code',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Your OTP Code</h2>
          <p>Your OTP is: <b style="font-size: 24px;">${otp}</b></p>
          <p>This OTP will expire in 10 minutes.</p>
        </div>
      `
    });
    console.log(`Email sent to ${to}`);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
};
*/
