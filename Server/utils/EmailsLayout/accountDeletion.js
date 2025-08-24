const sendEmail = require("../sendEmail");

async function sendAccountDeletionEmail(user) {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = currentDate.toLocaleTimeString("en-US", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
  });

  const accountId = user.id || `ACC-${Date.now().toString().slice(-8)}`;
  const deletionReason = user.deletionReason || "User requested deletion";
  const deletedBy = user.deletedBy || "Account holder";
  const username = user.username || user.name || "Valued User";

  const subject =
    "🚨 CRITICAL: Account Deletion Confirmation - Find Me Pakistan";

  const htmlContent = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="x-apple-disable-message-reformatting">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Account Deletion Confirmation - Find Me Pakistan</title>
    <style>
      @media screen and (max-width: 600px) {
        .mobile-padding { padding: 20px !important; }
        .mobile-font { font-size: 14px !important; }
        .mobile-title { font-size: 22px !important; }
        .mobile-button { font-size: 14px !important; padding: 12px 20px !important; }
        .mobile-grid { display: block !important; }
        .mobile-grid-item { margin-bottom: 15px !important; }
        .mobile-text-center { text-align: center !important; }
        .mobile-hide { display: none !important; }
      }
      @media screen and (max-width: 480px) {
        .mobile-small-padding { padding: 15px !important; }
        .mobile-small-font { font-size: 13px !important; }
        .mobile-small-title { font-size: 20px !important; }
      }
    </style>
  </head>
  <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fa; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
    <div style="max-width: 100%; margin: 0 auto;">
      <div style="max-width: 650px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.15);">
        
        <!-- Critical Alert Header -->
        <div style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); padding: 35px 20px; text-align: center; position: relative;" class="mobile-padding mobile-small-padding">
          
          <!-- Mobile-friendly badges -->
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px;">
            <div style="background: rgba(255,255,255,0.2); color: #ffffff; padding: 6px 12px; border-radius: 15px; font-size: 10px; font-weight: 700; text-transform: uppercase; backdrop-filter: blur(10px);" class="mobile-hide">
              ACCOUNT SECURITY
            </div>
            <div style="background: rgba(255,255,255,0.2); color: #ffffff; padding: 6px 12px; border-radius: 15px; font-size: 10px; font-weight: 700; text-transform: uppercase; backdrop-filter: blur(10px);">
              DELETION ALERT
            </div>
          </div>
          
          <div style="background-color: rgba(255,255,255,0.15); width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px);">
            <span style="color: #ffffff; font-size: 32px;">⚠️</span>
          </div>
          
          <h1 style="color: #ffffff; margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -0.5px; line-height: 1.2;" class="mobile-title mobile-small-title">Account Deletion Confirmed</h1>
          <p style="color: #f8d7da; margin: 15px 0 0 0; font-size: 16px; font-weight: 400; line-height: 1.4;" class="mobile-font">Critical Account Security Notification</p>
          
          <div style="margin-top: 20px; background: rgba(255,255,255,0.1); padding: 12px 20px; border-radius: 25px; display: inline-block; backdrop-filter: blur(10px);">
            <span style="color: #ffffff; font-size: 14px; font-weight: 600;" class="mobile-font">Account ID: ${accountId}</span>
          </div>
        </div>
        
        <!-- Content -->
        <div style="padding: 35px 20px;" class="mobile-padding mobile-small-padding">
          
          <!-- Personal Alert -->
          <div style="background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%); border: 2px solid #dc3545; border-radius: 12px; padding: 25px 20px; margin-bottom: 25px; position: relative;" class="mobile-padding">
            
            <div style="position: absolute; top: 10px; right: 15px; background: #dc3545; color: white; padding: 4px 8px; border-radius: 8px; font-size: 9px; font-weight: 700; text-transform: uppercase;" class="mobile-hide">
              CRITICAL
            </div>
            
            <h2 style="color: #721c24; margin: 0 0 15px 0; font-size: 22px; font-weight: 600; line-height: 1.3;" class="mobile-title">Dear ${username},</h2>
            <p style="color: #721c24; margin: 0; font-size: 16px; line-height: 1.6; font-weight: 500;" class="mobile-font">
              We are writing to confirm that a <strong style="background: rgba(220, 53, 69, 0.1); padding: 2px 4px; border-radius: 3px;">permanent account deletion</strong> has been processed for your Find Me Pakistan account. This notification serves as your official confirmation record.
            </p>
          </div>
          
          <!-- Account Information -->
          <div style="background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%); border: 2px solid #ffc107; border-radius: 12px; padding: 25px 20px; margin-bottom: 25px;" class="mobile-padding">
            <h3 style="color: #856404; margin: 0 0 20px 0; font-size: 18px; font-weight: 600; display: flex; align-items: center; line-height: 1.3;" class="mobile-font">
              <span style="background: #ffc107; color: #212529; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 14px; margin-right: 12px; font-weight: 700; flex-shrink: 0;">👤</span>
              Deleted Account Information
            </h3>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;" class="mobile-grid">
              <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; border-left: 4px solid #dc3545;" class="mobile-grid-item">
                <p style="color: #6c757d; margin: 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Account Name</p>
                <p style="color: #2c3e50; margin: 5px 0 0 0; font-size: 14px; font-weight: 700; word-break: break-word;" class="mobile-small-font">${username}</p>
              </div>
              <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;" class="mobile-grid-item">
                <p style="color: #6c757d; margin: 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Email Address</p>
                <p style="color: #2c3e50; margin: 5px 0 0 0; font-size: 14px; font-weight: 700; word-break: break-all;" class="mobile-small-font">${user.email}</p>
              </div>
              <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; border-left: 4px solid #17a2b8;" class="mobile-grid-item">
                <p style="color: #6c757d; margin: 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Deletion Date</p>
                <p style="color: #2c3e50; margin: 5px 0 0 0; font-size: 14px; font-weight: 700;" class="mobile-small-font">${formattedDate}</p>
              </div>
              <div style="background: rgba(255,255,255,0.8); padding: 15px; border-radius: 8px; border-left: 4px solid #6f42c1;" class="mobile-grid-item">
                <p style="color: #6c757d; margin: 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Deletion Time</p>
                <p style="color: #2c3e50; margin: 5px 0 0 0; font-size: 14px; font-weight: 700;" class="mobile-small-font">${formattedTime} PKT</p>
              </div>
            </div>
          </div>
          
          <!-- Data Deletion Summary -->
          <div style="background: linear-gradient(135deg, #e9ecef 0%, #f8f9fa 100%); border: 2px solid #6c757d; border-radius: 12px; padding: 25px 20px; margin-bottom: 25px;" class="mobile-padding">
            <h3 style="color: #495057; margin: 0 0 20px 0; font-size: 18px; font-weight: 600; line-height: 1.3;" class="mobile-font">🗑️ What Has Been Deleted</h3>
            
            <div style="background: rgba(255,255,255,0.8); padding: 20px 15px; border-radius: 8px; margin-bottom: 15px;" class="mobile-small-padding">
              <p style="color: #495057; margin: 0 0 15px 0; font-size: 14px; font-weight: 600;" class="mobile-small-font">The following data has been permanently removed:</p>
              
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;" class="mobile-grid">
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Profile Information</span>
                </div>
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Account Settings</span>
                </div>
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Saved Preferences</span>
                </div>
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Activity History</span>
                </div>
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Associated Reports</span>
                </div>
                <div style="display: flex; align-items: center; padding: 8px 0;" class="mobile-grid-item">
                  <span style="color: #dc3545; margin-right: 8px;">❌</span>
                  <span style="color: #495057; font-size: 13px;" class="mobile-small-font">Communication History</span>
                </div>
              </div>
            </div>
            
            <div style="background: #495057; color: white; padding: 15px; border-radius: 8px; text-align: center;" class="mobile-small-padding mobile-text-center">
              <p style="margin: 0; font-size: 13px; font-weight: 600; line-height: 1.4;" class="mobile-small-font">
                ⚠️ PERMANENT ACTION: This deletion is irreversible and cannot be undone. All associated data has been permanently removed from our systems.
              </p>
            </div>
          </div>
          
          <!-- Authorization Check -->
          <div style="background: linear-gradient(135deg, #f8d7da 0%, #f1aeb5 100%); border: 3px solid #dc3545; border-radius: 12px; padding: 25px 20px; margin-bottom: 25px; position: relative;" class="mobile-padding">
            
            <div style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); background: #dc3545; color: white; padding: 8px 16px; border-radius: 0 0 12px 12px; font-size: 11px; font-weight: 700; letter-spacing: 1px;" class="mobile-hide">
              SECURITY VERIFICATION
            </div>
            
            <h3 style="color: #721c24; margin: 15px 0 20px 0; font-size: 18px; font-weight: 600; text-align: center; line-height: 1.3;" class="mobile-font mobile-text-center">🛡️ Did You Authorize This Deletion?</h3>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0;" class="mobile-grid">
              <div style="background: rgba(255,255,255,0.9); padding: 20px 15px; border-radius: 8px; text-align: center; border: 2px solid #28a745;" class="mobile-grid-item mobile-small-padding mobile-text-center">
                <h4 style="color: #155724; margin: 0 0 10px 0; font-size: 15px; font-weight: 600; line-height: 1.3;" class="mobile-small-font">✅ If You Requested This</h4>
                <p style="color: #155724; margin: 0; font-size: 13px; line-height: 1.4;" class="mobile-small-font">
                  Thank you for using Find Me Pakistan. Your account has been successfully removed as requested.
                </p>
              </div>
              <div style="background: rgba(255,255,255,0.9); padding: 20px 15px; border-radius: 8px; text-align: center; border: 2px solid #dc3545;" class="mobile-grid-item mobile-small-padding mobile-text-center">
                <h4 style="color: #721c24; margin: 0 0 10px 0; font-size: 15px; font-weight: 600; line-height: 1.3;" class="mobile-small-font">❌ Unauthorized Deletion</h4>
                <p style="color: #721c24; margin: 0; font-size: 13px; line-height: 1.4;" class="mobile-small-font">
                  <strong>Contact us IMMEDIATELY</strong> - Your account may have been compromised.
                </p>
              </div>
            </div>
            
            <div style="background: #721c24; color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 15px;" class="mobile-small-padding mobile-text-center">
              <p style="margin: 0; font-size: 13px; font-weight: 600; line-height: 1.5;" class="mobile-small-font">
                🔒 SECURITY ALERT: If you did not request this deletion, contact our security team immediately. This may indicate unauthorized access to your account.
              </p>
            </div>
          </div>
          
          <!-- Recovery Information -->
          <div style="background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); border: 2px solid #2196f3; border-radius: 12px; padding: 25px 20px; margin-bottom: 25px;" class="mobile-padding">
            <h3 style="color: #0d47a1; margin: 0 0 20px 0; font-size: 18px; font-weight: 600; display: flex; align-items: center; line-height: 1.3;" class="mobile-font">
              <span style="background: #2196f3; color: white; width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 14px; margin-right: 12px; flex-shrink: 0;">ℹ️</span>
              Important Information
            </h3>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;" class="mobile-grid">
              <div style="background: rgba(255,255,255,0.8); padding: 18px 15px; border-radius: 8px; border-left: 4px solid #28a745;" class="mobile-grid-item mobile-small-padding">
                <h4 style="color: #2c3e50; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;" class="mobile-small-font">✅ Account Closure Complete</h4>
                <p style="color: #5a6c7d; margin: 0; font-size: 12px; line-height: 1.4;" class="mobile-small-font">Your account has been successfully removed from all our systems</p>
              </div>
              <div style="background: rgba(255,255,255,0.8); padding: 18px 15px; border-radius: 8px; border-left: 4px solid #ffc107;" class="mobile-grid-item mobile-small-padding">
                <h4 style="color: #2c3e50; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;" class="mobile-small-font">📧 Email Unsubscribed</h4>
                <p style="color: #5a6c7d; margin: 0; font-size: 12px; line-height: 1.4;" class="mobile-small-font">You will no longer receive emails from our platform</p>
              </div>
              <div style="background: rgba(255,255,255,0.8); padding: 18px 15px; border-radius: 8px; border-left: 4px solid #dc3545;" class="mobile-grid-item mobile-small-padding">
                <h4 style="color: #2c3e50; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;" class="mobile-small-font">🔒 Data Privacy</h4>
                <p style="color: #5a6c7d; margin: 0; font-size: 12px; line-height: 1.4;" class="mobile-small-font">All personal data has been securely deleted per privacy laws</p>
              </div>
            </div>
          </div>
          
          <!-- Emergency Contact Section -->
          <div style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); border-radius: 12px; padding: 25px 20px; text-align: center; color: white;" class="mobile-padding mobile-text-center">
            <h3 style="color: #ffffff; margin: 0 0 15px 0; font-size: 20px; font-weight: 600; line-height: 1.3;" class="mobile-font">🚨 Need Immediate Assistance?</h3>
            <p style="color: #f8d7da; margin: 0 0 20px 0; font-size: 15px; line-height: 1.5;" class="mobile-font">
              If this deletion was unauthorized or if you suspect any security issues, contact us immediately:
            </p>
            
            <!-- Mobile-optimized buttons -->
            <div style="margin: 20px 0;">
              <div style="margin-bottom: 15px;">
                <a href="tel:+92-XXX-XXXXXXX" style="background: rgba(255,255,255,0.2); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 15px; display: inline-block; backdrop-filter: blur(10px); margin: 5px; min-width: 200px; box-sizing: border-box;" class="mobile-button mobile-text-center">
                  📞 Security Hotline
                </a>
              </div>
              <div style="margin-bottom: 15px;">
              <a href="mailto:${process.env.EMAIL_USER}?subject=URGENT:%20Unauthorized%20Account%20Deletion%20-%20${accountId}" 
   style="background: rgba(255,255,255,0.2); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 15px; display: inline-block; backdrop-filter: blur(10px); margin: 5px; min-width: 200px; box-sizing: border-box;" 
   class="mobile-button mobile-text-center">
  📧 Email Security Team
</a>

              </div>
              <div>
                <a href="tel:15" style="background: rgba(255,255,255,0.3); color: #ffffff; padding: 15px 25px; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 15px; display: inline-block; backdrop-filter: blur(10px); margin: 5px; min-width: 200px; box-sizing: border-box; border: 2px solid rgba(255,255,255,0.3);" class="mobile-button mobile-text-center">
                  🚔 Emergency Police: 15
                </a>
              </div>
            </div>
            
            <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin-top: 20px;" class="mobile-small-padding">
              <p style="color: #ffffff; margin: 0; font-size: 12px; font-weight: 600;" class="mobile-small-font">REFERENCE INFORMATION</p>
              <p style="color: #f8d7da; margin: 5px 0 0 0; font-size: 11px; font-family: 'Courier New', monospace; word-break: break-all;" class="mobile-small-font">
                Account ID: ${accountId}<br/>
                Deletion: ${formattedDate} ${formattedTime} PKT
              </p>
            </div>
          </div>
        </div>
        
        <!-- Mobile-Responsive Footer -->
        <div style="background-color: #2c3e50; padding: 25px 20px; text-align: center;" class="mobile-padding mobile-text-center">
          <div style="margin-bottom: 20px;">
            <h4 style="color: #ffffff; margin: 0 0 10px 0; font-size: 18px; font-weight: 600; line-height: 1.3;" class="mobile-font">Find Me Pakistan</h4>
            <p style="color: #bdc3c7; margin: 0; font-size: 14px; line-height: 1.4;" class="mobile-small-font">
              Account Security & Privacy Division
            </p>
          </div>
          
          <div style="margin: 20px 0; padding: 15px 0; border-top: 1px solid #34495e; border-bottom: 1px solid #34495e;" class="mobile-small-padding">
            <p style="color: #e74c3c; margin: 0 0 8px 0; font-size: 13px; font-weight: 700;" class="mobile-small-font">⚠️ SECURITY EMERGENCY CONTACTS</p>
            <p style="color: #bdc3c7; margin: 0; font-size: 11px; line-height: 1.5; word-break: break-all;" class="mobile-small-font">
              Police Emergency: <a href="tel:15" style="color: #e74c3c; text-decoration: none; font-weight: 700;">15</a><br/>
              Security Hotline: <a href="tel:+92-XXX-XXXXXXX" style="color: #e74c3c; text-decoration: none; font-weight: 700;">+92-XXX-XXXXXXX</a><br/>
              Email: <a href="mailto:${process.env.EMAIL_USER}" style="color: #3498db; text-decoration: none; word-break: break-all;">${process.env.EMAIL_USER}</a>
            </p>
          </div>
          
          <div>
            <p style="color: #7f8c8d; margin: 0; font-size: 10px; line-height: 1.4; word-break: break-all;" class="mobile-small-font">
              © 2025 Find Me Pakistan - Security Division. All rights reserved.<br/>
              <span style="color: #e74c3c; font-weight: 600;">DELETION CONFIRMED:</span> Account ${accountId}<br/>
              Email: ${user.email} | ${formattedDate} ${formattedTime} PKT<br/>
              This is an official account security notification.
            </p>
          </div>
        </div>
      </div>
    </div>
  </body>
  </html>
`;

  await sendEmail({
    from: `"Find Me Pakistan - Account Security Division" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject,
    text: `
🚨 CRITICAL ACCOUNT SECURITY ALERT - ACCOUNT DELETION CONFIRMED
==============================================================

IMMEDIATE ATTENTION REQUIRED

Dear ${username},

This is an OFFICIAL CONFIRMATION that your Find Me Pakistan account has been PERMANENTLY DELETED from our systems.

ACCOUNT DELETION DETAILS:
========================
❌ ACCOUNT DELETED: ${username}
📧 Email Address: ${user.email}
🆔 Account ID: ${accountId}
📅 Deletion Date: ${formattedDate}
⏰ Deletion Time: ${formattedTime} (PKT)
👤 Deletion Authorized By: ${deletedBy}
📋 Reason: ${deletionReason}

WHAT HAS BEEN PERMANENTLY REMOVED:
=================================
❌ Profile Information & Settings
❌ Account Preferences & History  
❌ Associated Reports & Data
❌ Communication History
❌ All Personal Data & Files
❌ Platform Access & Permissions

⚠️ PERMANENT ACTION: This deletion is IRREVERSIBLE and cannot be undone. All associated data has been permanently removed from our systems in compliance with data privacy laws.

🛡️ SECURITY VERIFICATION: DID YOU AUTHORIZE THIS DELETION?

✅ IF YOU REQUESTED THIS DELETION:
- Thank you for using Find Me Pakistan
- Your account has been successfully removed as requested
- You will no longer receive any emails from our platform
- All your data has been securely deleted per privacy regulations

❌ IF YOU DID NOT AUTHORIZE THIS DELETION:
- This may indicate a serious security breach
- Your account may have been compromised
- Contact us IMMEDIATELY using the emergency contacts below
- This could be unauthorized access requiring urgent investigation

IMMEDIATE ACTIONS:
=================
🔒 Account Closure: Complete - removed from all systems
📧 Email Unsubscribed: You will receive no further communications
🛡️ Data Privacy: All personal data securely deleted per privacy laws

⚠️ SECURITY ALERT:
If you did not request this account deletion, your account security may have been compromised. Take immediate action to:
1. Contact our security team using the emergency numbers below
2. Check for any unauthorized access to your email account
3. Review your other online accounts for suspicious activity

EMERGENCY CONTACTS (AVAILABLE 24/7):
===================================
🚔 Police Emergency: 15
📞 Security Hotline: +92-XXX-XXXXXXX
📧 Security Team: ${process.env.EMAIL_USER}

When contacting us, please reference:
-------------------------------------
🆔 Account ID: ${accountId}
📅 Deletion Date: ${formattedDate}
⏰ Deletion Time: ${formattedTime} (PKT)

==============================================================
© 2025 Find Me Pakistan - Account Security Division
This is an official account security notification.
==============================================================
  `,
    html: htmlContent,
  });
}

module.exports = sendAccountDeletionEmail;
