const crypto = require("crypto");
const sendEmail = require("../sendEmail");

/**
 * Send account verification email
 * @param {string} email
 * @param {string} username - Recipient username
 */
const sendVerificationEmail = async (email, username) => {
  const verificationToken = crypto.randomBytes(32).toString("hex");
  const verifyURL = `${process.env.CLIENT_URL}/auth/verify/${verificationToken}`;
  const subject = "🔐 Verify Your Find Me Pakistan Account";
  const expiryTime = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleString(
    "en-US",
    {
      timeZone: "Asia/Karachi",
      dateStyle: "full",
      timeStyle: "short",
    }
  );

  const htmlContent = `
  <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Account - Find Me Pakistan</title>
</head>
<body style="margin:0; padding:0; background-color:#f8f9fa; font-family:Arial, Helvetica, sans-serif;">

  <!-- Outer wrapper -->
  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f8f9fa; padding:20px 0;">
    <tr>
      <td align="center">

        <!-- Main container -->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.12);">

          <!-- Header -->
          <tr>
            <td align="center" style="background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); padding:40px 30px;">
              <div style="background-color:rgba(255,255,255,0.15); width:80px; height:80px; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 20px;">
                <span style="font-size:32px;">🔐</span>
              </div>
              <h1 style="color:#ffffff; margin:0; font-size:28px; font-weight:700;">Account Verification</h1>
              <p style="color:#e8eaf6; margin:15px 0 0; font-size:16px;">Secure your Find Me Pakistan account</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding:40px 30px;">

              <!-- Welcome -->
              <h2 style="text-align:center; color:#2c3e50; margin:0 0 15px; font-size:24px; font-weight:600;">Welcome, ${username}! 🎉</h2>
              <p style="text-align:center; color:#5a6c7d; font-size:16px; line-height:1.6; margin:0 0 35px;">Thank you for joining Find Me Pakistan. You're just one step away from accessing your account.</p>

              <!-- Verification block -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f9fa; border-left:4px solid #667eea; border-radius:12px; padding:25px;">
                <tr>
                  <td>
                    <h3 style="color:#2c3e50; margin:0 0 20px; font-size:18px; font-weight:600;">
                      <span style="background:#667eea; color:#fff; width:24px; height:24px; border-radius:50%; display:inline-block; text-align:center; line-height:24px; font-size:12px; font-weight:bold; margin-right:12px;">1</span>
                      Verify Your Email Address
                    </h3>
                    <p style="color:#5a6c7d; font-size:14px; line-height:1.5; margin:0 0 20px;">Click the button below to confirm your email and activate your account.</p>

                    <!-- Button -->
                    <div style="text-align:center; margin:25px 0;">
                      <a href="${verifyURL}" style="background:#667eea; background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); color:#fff; padding:16px 40px; text-decoration:none; border-radius:8px; font-weight:600; font-size:16px; display:inline-block;">✓ Verify My Account</a>
                    </div>

                    <!-- Fallback link -->
                    <p style="font-size:12px; color:#6c757d; margin:0 0 5px;"><strong>Can't click the button?</strong></p>
                    <p style="word-break:break-all; font-family:Courier, monospace; font-size:11px; background:#f8f9fa; padding:8px; border-radius:4px; color:#667eea;">${verifyURL}</p>
                  </td>
                </tr>
              </table>

              <!-- Info -->
              <div style="margin-top:30px; background:#fff3cd; border:1px solid #ffeaa7; border-radius:8px; padding:20px;">
                <h4 style="margin:0 0 12px; font-size:16px; color:#856404;">⏰ Important Information</h4>
                <ul style="padding-left:20px; margin:0; font-size:14px; color:#856404; line-height:1.6;">
                  <li><strong>Link Expires:</strong> ${expiryTime} (PKT)</li>
                  <li><strong>One-time use:</strong> This verification link can only be used once</li>
                  <li><strong>Security:</strong> Unique to your account</li>
                  <li><strong>Support:</strong> Contact us for a new link</li>
                </ul>
              </div>

            </td>
          </tr>

          <!-- Security Notice -->
          <tr>
            <td style="background:#f8d7da; border-top:3px solid #dc3545; padding:20px 30px;">
              <h4 style="margin:0 0 10px; font-size:14px; color:#721c24;">🛡️ Security Notice</h4>
              <p style="margin:0; font-size:13px; color:#721c24; line-height:1.5;">
                <strong>Didn't create an account?</strong> Ignore this email or 
                <a href="mailto:${
                  process.env.EMAIL_USER
                }?subject=Unauthorized Account Creation" style="color:#dc3545; font-weight:600;">report it</a>. 
                No account will be created without verification.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#2c3e50; padding:30px; text-align:center;">
              <h4 style="color:#fff; margin:0 0 10px; font-size:18px;">Find Me Pakistan</h4>
              <p style="color:#bdc3c7; font-size:14px; margin:0 0 20px;">Your trusted platform for services across Pakistan</p>
              <p style="color:#95a5a6; font-size:12px; margin:0 0 15px; line-height:1.4;">
                Need help? Contact: 
                <a href="mailto:${
                  process.env.EMAIL_USER
                }" style="color:#3498db;">📧 ${process.env.EMAIL_USER}</a> | 
                <a href="tel:+92-XXX-XXXXXXX" style="color:#3498db;">📞 +92-XXX-XXXXXXX</a>
              </p>
              <p style="color:#7f8c8d; font-size:11px; margin:0; line-height:1.4;">
                © 2025 Find Me Pakistan. All rights reserved.<br/>
                Sent to <strong>${email}</strong><br/>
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
</body>
</html>

`;

  await sendEmail({
    from: `"Find Me Pakistan - Account Security" <${process.env.EMAIL_USER}>`,
    to: email,
    subject,
    text: `
Welcome to Find Me Pakistan, ${username}!

Thank you for creating your account. To complete the registration process and secure your account, please verify your email address.

VERIFICATION REQUIRED
====================

Click the following link to verify your account:
${verifyURL}

IMPORTANT DETAILS:
- This link expires on: ${expiryTime} (Pakistan Time)
- This is a one-time verification link
- The link is unique to your account for security

WHAT'S NEXT?
After verification, you can:
✓ Complete your profile setup
✓ Explore our services and features  
✓ Connect with other users
✓ Access all platform features

SECURITY NOTICE:
If you didn't create this account, please ignore this email or contact our security team at ${process.env.EMAIL_USER}

Need help? Contact our support team:
Email: ${process.env.EMAIL_USER}
Phone: +92-XXX-XXXXXXX

Best regards,
Find Me Pakistan Security Team

---
© 2025 Find Me Pakistan. All rights reserved.
This email was sent to: ${email}
    `,
    html: htmlContent,
  });

  return verificationToken;
};

module.exports = sendVerificationEmail;
