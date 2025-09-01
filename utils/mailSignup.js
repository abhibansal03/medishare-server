const transporter = require('./mailer'); // or wherever your transporter is defined

function sendSignupMail(toEmail, fullName) {
  const mailOptions = {
    from: '"MediCare Share" ab2004bansal@gmail.com',
    to: toEmail,
    subject: `🎉 Welcome to MediCare Share, ${fullName}!`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; color: #333; padding: 20px;">
        <h2 style="color: #2e7d32;">🎉 Congratulations, ${fullName}!</h2>
        <p>Thank you for joining <strong>MediCare Share</strong>.</p>
        <p>Your account has been successfully created and you're now part of a community that cares about sharing and saving lives.</p>
        <br/>
        <a style="padding: 10px 20px; background-color: #132F5F; color: white; text-decoration: none; border-radius: 4px;" 
           href="https://your-frontend-url.com/login">Login Now</a>
        <br/><br/>
        <p>Warm regards,<br/>The MediCare Share Team</p>
      </div>
    `
  };

  return transporter.sendMail(mailOptions);
}

module.exports = { sendSignupMail };
