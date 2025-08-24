const sendEmail = require("../sendEmail"); // adjust path
const mongoose = require("mongoose");

async function sendDeletionNoticeEmail(report) {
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

  const reportId = report.id || `FMP-${Date.now().toString().slice(-8)}`;
  const deletionReason = report.deletionReason || "Administrative action";
  const deletedBy = report.deletedBy || "System Administrator";

  const subject = `🚨 URGENT: Missing Person Report Deletion Notice - ${report.fullName} (#${reportId})`;

  const htmlContent =
    `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Report Deletion Notice - Find Me Pakistan</title>
</head>
<body style="margin:0; padding:0; background-color:#f8f9fa; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f8f9fa; padding:15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="650" cellspacing="0" cellpadding="0" border="0" style="max-width:650px; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 8px 32px rgba(0,0,0,0.15);">
          
          <!-- HEADER -->
          <tr>
            <td style="background:linear-gradient(135deg,#dc3545 0%,#c82333 100%); padding:35px 20px; text-align:center; color:#fff;">
              <div style="font-size:11px; font-weight:700; text-transform:uppercase; margin-bottom:10px;">
                <span style="background:rgba(255,255,255,0.2); padding:6px 14px; border-radius:15px; margin-right:6px;">URGENT NOTICE</span>
                <span style="background:rgba(255,255,255,0.2); padding:6px 14px; border-radius:15px;">DELETION ALERT</span>
              </div>
              <div style="background-color:rgba(255,255,255,0.15); width:80px; height:80px; border-radius:50%; margin:0 auto 15px; display:flex; align-items:center; justify-content:center;">
                <span style="font-size:36px;">⚠️</span>
              </div>
              <h1 style="margin:0; font-size:24px; font-weight:700;">Report Deletion Notice</h1>
              <p style="margin:10px 0 0; font-size:14px; color:#f8d7da;">Missing Person Case Management System</p>
              <p style="margin:15px auto 0; display:inline-block; background:rgba(255,255,255,0.1); padding:8px 16px; border-radius:25px; font-size:13px; font-weight:600;">
                Case ID: #${reportId}
              </p>
            </td>
          </tr>

          <!-- BODY CONTENT -->
          <tr>
            <td style="padding:25px 20px;">

              <!-- ALERT BOX -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:20px; background:#f8d7da; border:2px solid #dc3545; border-radius:10px;">
                <tr>
                  <td style="padding:20px; color:#721c24;">
                    <h2 style="margin:0 0 10px; font-size:20px;">Dear ${
                      report.contactName || "Valued Reporter"
                    },</h2>
                    <p style="margin:0; font-size:15px; line-height:1.5;">We are writing to inform you of a <strong>critical action</strong> regarding your missing person report. This requires your immediate attention.</p>
                  </td>
                </tr>
              </table>

              <!-- DELETION DETAILS -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:20px; background:#fff3cd; border:2px solid #ffc107; border-radius:10px;">
                <tr>
                  <td style="padding:20px; font-size:15px; color:#856404;">
                    <h3 style="margin:0 0 15px; font-size:18px;">Report Deletion Notification</h3>
                    <p style="margin:0 0 10px;">The report for <strong>${
                      report.fullName
                    }</strong> has been <span style="color:#dc3545; font-weight:bold;">DELETED</span>.</p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding:8px; font-size:13px;"><strong>Deletion Date:</strong><br>${formattedDate}</td>
                        <td style="padding:8px; font-size:13px;"><strong>Deletion Time:</strong><br>${formattedTime} PKT</td>
                      </tr>
                      <tr>
                        <td style="padding:8px; font-size:13px;"><strong>Action By:</strong><br>${deletedBy}</td>
                        <td style="padding:8px; font-size:13px;"><strong>Reason:</strong><br>${deletionReason}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CASE SUMMARY -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:20px; background:#f8f9fa; border:2px solid #6c757d; border-radius:10px;">
                <tr>
                  <td style="padding:20px; font-size:14px; color:#495057;">
                    <h3 style="margin:0 0 15px; font-size:16px;">📋 Case Summary (Prior to Deletion)</h3>
                    <p><strong>Missing Person:</strong> ${report.fullName}</p>
                    <p><strong>Original Report Date:</strong> ${
                      report.reportDate
                        ? new Date(report.reportDate).toLocaleDateString(
                            "en-US",
                            { timeZone: "Asia/Karachi" }
                          )
                        : "N/A"
                    }</p>
                    <p><strong>Last Status:</strong> ${
                      report.lastStatus || "Active Investigation"
                    }</p>
                    <p><strong>Your Contact:</strong> ${report.contactEmail}</p>
                  </td>
                </tr>
              </table>

              <!-- ACTION REQUIRED -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:20px; background:#f1aeb5; border:3px solid #dc3545; border-radius:10px;">
                <tr>
                  <td style="padding:20px; text-align:center; color:#dc3545;">
                    <h3 style="margin:0 0 15px; font-size:18px;">⚠️ Did You Authorize This Deletion?</h3>
                    <p style="font-size:14px; margin:0 0 10px;">✅ If you requested this: Your case is closed.</p>
                    <p style="font-size:14px; margin:0;">❌ If not: Contact us immediately, your account may be compromised.</p>
                  </td>
                </tr>
              </table>

              <!-- CONTACT -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#dc3545; border-radius:10px; padding:20px; color:#fff; text-align:center;">
                <tr>
                  <td>
                    <h3 style="margin:0 0 10px; font-size:18px;">🚨 IMMEDIATE ASSISTANCE REQUIRED</h3>
                    <p style="font-size:14px; margin:0 0 15px;">If unauthorized, contact us immediately:</p>
                    <p style="margin:5px 0;">🚔 <a href="tel:15" style="color:#fff; text-decoration:none;">Police Emergency: 15</a></p>
                    <p style="margin:5px 0;">📞 <a href="tel:+92-XXX-XXXXXXX" style="color:#fff; text-decoration:none;">Security Hotline</a></p>
                    <p style="margin:5px 0;">
    📧 <a href="mailto:` +
    process.env.EMAIL_USER +
    `?subject=` +
    encodeURIComponent(
      "URGENT: Unauthorized Report Deletion - Case " + reportId
    ) +
    `" style="color:#fff; text-decoration:none;">
      Email Security Team
    </a>
  </p> </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background:#2c3e50; padding:20px; text-align:center; color:#bdc3c7; font-size:12px;">
              <p style="margin:0;">© 2025 Find Me Pakistan - Security Division<br/>Case ${reportId} | Contact: ${report.contactEmail}</p>
              <p style="margin:5px 0 0;">Generated: ${formattedDate} at ${formattedTime} (PKT)</p>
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
    from: `"Find Me Pakistan - Security Alert System" <${process.env.EMAIL_USER}>`,
    to: report.contactEmail,
    subject,
    text: `
🚨 URGENT SECURITY ALERT - MISSING PERSON REPORT DELETION
========================================================

IMMEDIATE ATTENTION REQUIRED

Dear ${report.contactName || "Valued Reporter"},

This is a CRITICAL SECURITY NOTIFICATION regarding your missing person report.

DELETION DETAILS:
================
❌ REPORT DELETED: ${report.fullName}
📅 Deletion Date: ${formattedDate}
⏰ Deletion Time: ${formattedTime} (PKT)
🆔 Case Reference: ${reportId}
👤 Action Performed By: ${deletedBy}
📋 Stated Reason: ${deletionReason}

CASE SUMMARY (BEFORE DELETION):
==============================
Missing Person: ${report.fullName}
Original Report Date: ${
      report.reportDate
        ? new Date(report.reportDate).toLocaleDateString("en-US", {
            timeZone: "Asia/Karachi",
          })
        : "N/A"
    }
Last Known Status: ${report.lastStatus || "Active Investigation"}
Contact Email: ${report.contactEmail}

🚨 CRITICAL QUESTION: DID YOU AUTHORIZE THIS DELETION?

✅ IF YOU REQUESTED THIS DELETION:
- Thank you for informing us
- Your case has been successfully closed
- No further action is required

❌ IF YOU DID NOT AUTHORIZE THIS DELETION:
- This may indicate a serious security breach
- Your account may have been compromised
- Contact us IMMEDIATELY using the emergency contacts below

IMMEDIATE ACTIONS AVAILABLE:
==========================
🆘 EMERGENCY RECOVERY: If unauthorized, we can attempt data recovery within 48 hours
📋 RE-FILE REPORT: Create a new report if the case is still active
🔐 SECURITY REVIEW: Strengthen your account security settings

⚠️ SECURITY WARNING:
If you did not request this deletion, your account security may be compromised. 
Take immediate action to secure your account and contact our security team.

EMERGENCY CONTACTS (AVAILABLE 24/7):
===================================
🚔 Police Emergency: 15
📞 Security Hotline: +92-XXX-XXXXXXX
📧 Security Email: ${process.env.EMAIL_USER}

When contacting us, please reference:
- Case ID: ${reportId}
- Deletion Time: ${formattedDate} ${formattedTime} PKT
- Your email: ${report.contactEmail}

TIME-SENSITIVE NOTICE:
=====================
⏱️  Data recovery is only possible within 48 hours of deletion
🔒 If this was unauthorized, immediate action is required to secure your account
📞 Our security team is standing by to assist you

We take the security of missing person reports very seriously. If you have any concerns about this deletion, please contact us immediately.

Emergency Response Team
Find Me Pakistan - Security Division

---
🚨 CONFIDENTIAL SECURITY ALERT 🚨
This message contains sensitive security information for case ${reportId}.
If you received this in error, please contact ${
      process.env.EMAIL_USER
    } immediately.

© 2025 Find Me Pakistan. All rights reserved.
Generated: ${formattedDate} ${formattedTime} PKT
  `,
    html: htmlContent,
  });
}

module.exports = sendDeletionNoticeEmail;
