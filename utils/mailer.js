const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ab2004bansal@gmail.com",
    pass: "yrfy kxvj bopu droi",
  },
});

module.exports = transporter;