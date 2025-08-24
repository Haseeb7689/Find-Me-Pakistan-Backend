const sendEmail = require("../sendEmail");

const sendWelcomeEmail = async (user) => {
  await sendEmail({
    from: `"Find Me Pakistan - Welcome Team" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: "🎉 Welcome to Find Me Pakistan - Account Successfully Verified!",
    text: `
Dear ${user.name},

🎉 CONGRATULATIONS! Your account has been successfully verified!

Welcome to Find Me Pakistan - your trusted platform for connecting and discovering services across Pakistan.

ACCOUNT DETAILS:
================
✓ Email: ${user.email}
✓ Username: ${user.username || user.name}
✓ Verification Status: COMPLETED
✓ Account Status: ACTIVE
✓ Verified On: ${new Date().toLocaleString("en-US", {
      timeZone: "Asia/Karachi",
    })} (PKT)

WHAT'S NEXT?
============
Now that your account is verified, you can:

1. 🔐 LOG IN TO YOUR ACCOUNT
   Visit: ${process.env.CLIENT_URL}/auth/login
   
2. 📝 COMPLETE YOUR PROFILE
   - Add profile picture
   - Update personal information
   - Set preferences
   
3. 🔍 EXPLORE OUR PLATFORM
   - Browse services
   - Connect with other users
   - Discover local businesses
   
4. 🛡️ SECURE YOUR ACCOUNT
   - Enable two-factor authentication
   - Update password if needed
   - Review privacy settings

GETTING STARTED TIPS:
====================
→ Take a moment to familiarize yourself with our platform
→ Update your profile for better visibility
→ Explore our community guidelines
→ Check out our featured services and recommendations

NEED HELP?
==========
Our support team is here to assist you:
📧 Email: ${process.env.EMAIL_USER}
📞 Phone: +92-XXX-XXXXXXX
🌐 Help Center: ${process.env.CLIENT_URL}/help
💬 Live Chat: Available on our website

STAY CONNECTED:
===============
Follow us for updates and news:
🔗 Website: ${process.env.CLIENT_URL}
📱 Mobile App: Coming Soon!

Thank you for choosing Find Me Pakistan. We're excited to have you as part of our community!

Best regards,
The Find Me Pakistan Welcome Team

---
This email was sent to: ${user.email}
If you have any questions, please don't hesitate to contact us.

© 2025 Find Me Pakistan. All rights reserved.
  `,
    html: `
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Account Verified Successfully - Find Me Pakistan</title>
</head>
<body style="margin:0; padding:0; font-family:Segoe UI, Tahoma, Geneva, Verdana, sans-serif; background-color:#f8f9fa;">
  <center>
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f8f9fa; padding:20px 0;">
  <tr>
    <td align="center">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px; background:#fff; border-radius:8px; overflow:hidden; box-shadow:0 2px 6px rgba(0,0,0,0.1); font-family:Arial, sans-serif; color:#333;">
   
            <!-- Header -->
            <tr>
              <td align="center" bgcolor="#28a745" style="padding:40px 30px; background:linear-gradient(135deg, #28a745 0%, #20c997 100%);">
                <div style="width:90px; height:90px; border-radius:50%; background-color:rgba(255,255,255,0.2); text-align:center; line-height:90px; margin:0 auto 20px;">
                  <span style="font-size:36px; color:#ffffff;">🎉</span>
                </div>
                <h1 style="color:#ffffff; margin:0; font-size:32px; font-weight:700;">Account Verified!</h1>
                <p style="color:#d4edda; margin:15px 0 0 0; font-size:18px;">Welcome to Find Me Pakistan</p>
                <div style="margin-top:25px;">
                  <span style="background:rgba(255,255,255,0.2); color:#ffffff; padding:8px 20px; border-radius:25px; font-size:14px; font-weight:600;">
                    ✓ Successfully Activated
                  </span>
                </div>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:40px 30px;">
                
                <!-- Greeting -->
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td align="center">
                      <h2 style="color:#2c3e50; font-size:28px; margin:0 0 15px 0; font-weight:600;">
                        Congratulations, ${user.name}! 🚀
                      </h2>
                      <p style="color:#5a6c7d; font-size:18px; line-height:1.6; margin:0;">
                        Your account has been successfully verified and is now fully active. You're all set to explore everything Find Me Pakistan has to offer!
                      </p>
                    </td>
                  </tr>
                </table>

                <!-- Account Status -->
                <!-- Account Information Section -->
<table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#f0fdf4" style="margin:30px 0; border:2px solid #22c55e; border-radius:12px;">
  <tr>
    <td style="padding:20px;">
      <h3 style="color:#15803d; margin:0 0 15px 0; font-size:18px; font-weight:600; font-family:Arial, sans-serif;">
        <span style="background:#22c55e; color:#ffffff; width:24px; height:24px; border-radius:50%; display:inline-block; text-align:center; line-height:24px; font-size:14px; margin-right:8px;">✓</span>
        Account Information
      </h3>

      <!-- First Row -->
      <!-- First Row -->
<table border="0" cellpadding="0" cellspacing="0" width="100%">
  <tr>
    <!-- Email -->
    <td valign="top" width="50%" style="padding-right:10px;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#ffffff" style="border-radius:8px;">
        <tr>
          <td style="padding:15px;">
            <p style="color:#16a34a; margin:0; font-size:12px; font-weight:600; text-transform:uppercase; font-family:Arial, sans-serif;">Email Address</p>
            <p style="color:#2c3e50; margin:5px 0 0 0; font-size:14px; font-weight:600; font-family:Arial, sans-serif;">
              ${user.email}
            </p>
          </td>
        </tr>
      </table>
    </td>

    <!-- Username -->
    <td valign="top" width="50%" style="padding-left:10px;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#ffffff" style="border-radius:8px;">
        <tr>
          <td style="padding:15px;">
            <p style="color:#16a34a; margin:0; font-size:12px; font-weight:600; text-transform:uppercase; font-family:Arial, sans-serif;">Username</p>
            <p style="color:#2c3e50; margin:5px 0 0 0; font-size:14px; font-weight:600; font-family:Arial, sans-serif;">
              ${user.username || user.name}
            </p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>


      <!-- Spacer Row -->
      <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr><td height="15" style="font-size:0; line-height:0;">&nbsp;</td></tr>
      </table>

      <!-- Second Row -->
      <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <!-- Status -->
          <td width="48%" valign="top" bgcolor="#ffffff" style="border-radius:8px; padding:15px;">
            <p style="color:#16a34a; margin:0; font-size:12px; font-weight:600; text-transform:uppercase; font-family:Arial, sans-serif;">Status</p>
            <p style="color:#2c3e50; margin:5px 0 0 0; font-size:14px; font-weight:600; font-family:Arial, sans-serif;">
              Active &amp; Verified
            </p>
          </td>

          <td width="4%"></td> <!-- Spacer -->

          <!-- Verified On -->
          <td width="48%" valign="top" bgcolor="#ffffff" style="border-radius:8px; padding:15px;">
            <p style="color:#16a34a; margin:0; font-size:12px; font-weight:600; text-transform:uppercase; font-family:Arial, sans-serif;">Verified On</p>
            <p style="color:#2c3e50; margin:5px 0 0 0; font-size:14px; font-weight:600; font-family:Arial, sans-serif;">
              ${new Date().toLocaleDateString("en-US", {
                timeZone: "Asia/Karachi",
                dateStyle: "medium",
              })}
            </p>
          </td>
        </tr>
      </table>

    </td>
  </tr>
</table>


                <!-- Quick Action -->
                <table border="0" cellpadding="20" cellspacing="0" width="100%" bgcolor="#1d4ed8" style="border-radius:12px; margin-bottom:30px; background:linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);">
                  <tr>
                    <td align="center">
                      <div style="width:50px; height:50px; border-radius:50%; background:rgba(255,255,255,0.2); text-align:center; line-height:50px; margin:0 auto 15px;">
                        <span style="font-size:24px; color:#ffffff;">🔐</span>
                      </div>
                      <h4 style="color:#ffffff; margin:0 0 10px 0; font-size:18px; font-weight:600;">Access Your Account</h4>
                      <p style="color:#dbeafe; margin:0 0 20px 0; font-size:14px;">Log in now and start exploring</p>
                      <a href="${
                        process.env.WEB_URL
                      }/login" style="background:rgba(255,255,255,0.2); color:#ffffff; padding:12px 24px; border-radius:8px; text-decoration:none; font-size:14px; font-weight:600; display:inline-block;">
                        Login Now →
                      </a>
                    </td>
                  </tr>
                </table>

                <!-- Next Steps -->
                <table border="0" cellpadding="20" cellspacing="0" width="100%" bgcolor="#e2e8f0" style="border-radius:12px; margin-bottom:30px; background:linear-gradient(135deg,#f8fafc 0%,#e2e8f0 100%);">
  <tr>
    <td>
      <h3 style="color:#2c3e50; font-size:20px; font-weight:600; text-align:center; margin:0 0 20px 0;">📋 What's Next?</h3>
      <table border="0" cellpadding="15" cellspacing="0" width="100%">
        
        <!-- Step 1 -->
        <tr>
          <td bgcolor="#ffffff" style="border-left:4px solid #3b82f6; border-radius:8px;">
            <h4 style="color:#2c3e50; font-size:16px; margin:0 0 8px 0;">1. Explore Platform</h4>
            <p style="color:#5a6c7d; font-size:14px; margin:0;">Browse services, discover local businesses, and connect with our community</p>
          </td>
        </tr>
        
        <!-- Spacer -->
        <tr>
          <td height="15"></td>
        </tr>
        
        <!-- Step 2 -->
        <tr>
          <td bgcolor="#ffffff" style="border-left:4px solid #10b981; border-radius:8px;">
            <h4 style="color:#2c3e50; font-size:16px; margin:0 0 8px 0;">2. Secure Account</h4>
            <p style="color:#5a6c7d; font-size:14px; margin:0;">Enable two-factor authentication and review your privacy settings</p>
          </td>
        </tr>
        
        <!-- Spacer -->
        <tr>
          <td height="15"></td>
        </tr>
        
        <!-- Step 3 -->
        <tr>
          <td bgcolor="#ffffff" style="border-left:4px solid #f59e0b; border-radius:8px;">
            <h4 style="color:#2c3e50; font-size:16px; margin:0 0 8px 0;">3. Get Connected</h4>
            <p style="color:#5a6c7d; font-size:14px; margin:0;">Follow businesses, join communities, and start networking</p>
          </td>
        </tr>
        
      </table>
    </td>
  </tr>
</table>


                <!-- Support -->
<table border="0" cellpadding="20" cellspacing="0" width="100%" bgcolor="#dbeafe" style="border-radius:12px; border:2px solid #3b82f6; margin-bottom:30px; background:linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%);">
  <tr>
    <td align="center">
      <h4 style="color:#1e40af; font-size:18px; font-weight:600; margin:0 0 15px 0;">💬 Need Help Getting Started?</h4>
      <p style="color:#3730a3; font-size:14px; margin:0 0 20px 0;">Our support team is here to help you make the most of your Find Me Pakistan experience.</p>
      
      <!-- BUTTONS IN A NESTED TABLE -->
      <table border="0" cellpadding="0" cellspacing="0" align="center">
        <tr>
          <td align="center" style="padding-right:8px;">
            <a href="mailto:${process.env.EMAIL_USER}" 
               style="display:inline-block; background:#3b82f6; color:#ffffff; padding:10px 20px; text-decoration:none; border-radius:6px; font-weight:600; font-size:13px;">📧 Email Support</a>
          </td>
          <td align="center" style="padding-left:8px;">
            <a href="tel:+92-XXX-XXXXXXX" 
               style="display:inline-block; background:#10b981; color:#ffffff; padding:10px 20px; text-decoration:none; border-radius:6px; font-weight:600; font-size:13px;">📞 Call Us</a>
          </td>
        </tr>
      </table>
      
    </td>
  </tr>
</table>

              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td bgcolor="#2c3e50" align="center" style="padding:30px;">
                <h4 style="color:#ffffff; margin:0 0 10px 0; font-size:20px; font-weight:600;">Find Me Pakistan</h4>
                <p style="color:#bdc3c7; margin:0 0 20px 0; font-size:16px;">Your trusted platform for connecting and discovering services across Pakistan</p>
                <p style="color:#95a5a6; font-size:14px; font-weight:600; margin:0 0 15px 0;">Stay Connected With Us</p>
                <a href="${
                  process.env.WEB_URL
                }" style="color:#3498db; text-decoration:none; font-size:13px; margin-right:10px;">🌐 Website</a>
                <a href="${
                  process.env.WEB_URL
                }/About-us" style="color:#3498db; text-decoration:none; font-size:13px; margin-right:10px;">ℹ️ About Us</a>
                <a href="${
                  process.env.WEB_URL
                }/contact-us" style="color:#3498db; text-decoration:none; font-size:13px; margin-right:10px;">📞 Contact</a>
                <a href="${
                  process.env.WEB_URL
                }/privacy" style="color:#3498db; text-decoration:none; font-size:13px;">🛡️ Privacy</a>
                <p style="color:#7f8c8d; font-size:12px; margin:20px 0 0 0;">
                  © 2025 Find Me Pakistan. All rights reserved.<br/>
                  This welcome email was sent to <strong>${
                    user.email
                  }</strong><br/>
                  Generated: ${new Date().toLocaleString("en-US", {
                    timeZone: "Asia/Karachi",
                  })} (PKT)
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>

  `,
  });
};

module.exports = sendWelcomeEmail;
