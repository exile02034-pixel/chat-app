import nodemailer from 'nodemailer';


export const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: EMAIL_USER,  
    pass: PASS_USER,  
  },
});


export const sendEmail = async ({ to, subject, text, html }) => {
  return await transporter.sendMail({
    from: `"Chat App" <${process.env.EMAIL_USER}>`, 
    to,
    subject,
    text,
    html,
  });
};
