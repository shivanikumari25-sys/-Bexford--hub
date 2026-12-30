const nodemailer = require("nodemailer");

let transporter;

// Transporter ek hi baar banao
const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("Email credentials are missing");
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });
  }
  return transporter;
};

// User ke input ko HTML me daalne se pehle safe karo
const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const sendEmail = ({ to, subject, text, html }) =>
  getTransporter().sendMail({
    from: `"Bexford Business Hub" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });

const sendWelcomeEmail = (user) =>
  sendEmail({
    to: user.email,
    subject: "Welcome to Bexford Business Hub",
    text: `Welcome ${user.name}! Your account has been successfully created.`,
    html: `
      <h2>Welcome ${escapeHtml(user.name)}!</h2>
      <p>Your account has been successfully created.</p>
      <p>Thank you for joining us.</p>
    `,
  });

module.exports = { sendEmail, sendWelcomeEmail };

















// const nodemailer = require("nodemailer");

// const createTransporter = () => {
//   if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
//     throw new Error("Email credentials are missing");
//   }

//   return nodemailer.createTransport({
//     service: process.env.EMAIL_SERVICE || "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS
//     }
//   });
// };


// const sendEmail = async ({ to, subject, text, html }) => {
//   const transporter = createTransporter();

//   return transporter.sendMail({
//     from: `"Bexford Business Hub" <${process.env.EMAIL_USER}>`,
//     to,
//     subject,
//     text,
//     html
//   });
// };

// const sendWelcomeEmail = async (user) => {
//   return sendEmail({
//     to: user.email,
//     subject: "Welcome to Bexford Business Hub",
//     html: `
//       <h2>Welcome ${user.name}!</h2>
//       <p>Your account has been successfully created.</p>
//       <p>Thank you for joining us.</p>
//     `
//   });
// };

// module.exports = {
//   sendEmail,
//   sendWelcomeEmail
// };
