const { generateStatusUpdatePDF } = require("../pdfGenerator");
const sendEmail = require("../sendEmail");

async function sendReportUpdate(report, status) {
  const pdfBuffer = await generateStatusUpdatePDF(report);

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
  const urgencyLevel =
    status?.toLowerCase().includes("found") ||
    status?.toLowerCase().includes("located")
      ? "high"
      : status?.toLowerCase().includes("active") ||
        status?.toLowerCase().includes("investigating")
      ? "medium"
      : "normal";

  const statusIcon =
    status?.toLowerCase().includes("found") ||
    status?.toLowerCase().includes("located")
      ? "✅"
      : status?.toLowerCase().includes("active") ||
        status?.toLowerCase().includes("investigating")
      ? "🔍"
      : status?.toLowerCase().includes("closed")
      ? "📋"
      : "📄";

  const subject = `${statusIcon} Critical Update: Missing Person Report #${reportId} - ${report.fullName}`;

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Missing Person Report Update - Find Me Pakistan</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  </head>
  <body style="margin:0; padding:0; background-color:#f8f9fa; font-family:Segoe UI, Tahoma, Geneva, Verdana, sans-serif;">
    <center>
      <table border="0" cellpadding="0" cellspacing="0" width="100%" bgcolor="#f8f9fa">
        <tr>
          <td align="center">
            <table border="0" cellpadding="0" cellspacing="0" width="650" style="max-width:650px; background-color:#ffffff; border-radius:12px; box-shadow:0 8px 32px rgba(0,0,0,0.12);" role="presentation">
              
              <!-- Header -->
              <tr>
                <td align="center" bgcolor="#6f42c1" style="padding:35px 20px; background: linear-gradient(135deg, ${
                  urgencyLevel === "high"
                    ? "#dc3545, #c82333"
                    : urgencyLevel === "medium"
                    ? "#fd7e14, #e8590c"
                    : "#6f42c1, #5a2d91"
                });">
                  
                  <!-- Badge -->
                  <table border="0" cellpadding="0" cellspacing="0" width="100%">
                    <tr>
                      <td align="right">
                        <span style="display:inline-block; background:rgba(255,255,255,0.2); color:#ffffff; padding:6px 14px; border-radius:15px; font-size:11px; font-weight:700; text-transform:uppercase;">
                          ${
                            urgencyLevel === "high"
                              ? "URGENT"
                              : urgencyLevel === "medium"
                              ? "ACTIVE"
                              : "UPDATE"
                          }
                        </span>
                      </td>
                    </tr>
                  </table>

                  <!-- Icon -->
                  <div style="background-color:rgba(255,255,255,0.15); width:80px; height:80px; border-radius:50%; margin:20px auto; text-align:center; line-height:80px; font-size:32px; color:#ffffff;">
                    ${statusIcon}
                  </div>

                  <h1 style="color:#ffffff; font-size:26px; font-weight:700; margin:0;">Report Status Update</h1>
                  <p style="color:rgba(255,255,255,0.9); font-size:16px; margin:10px 0 20px 0;">Missing Person Case Management System</p>

                  <span style="display:inline-block; background:rgba(255,255,255,0.1); padding:10px 20px; border-radius:25px; color:#ffffff; font-size:14px; font-weight:600;">
                    Report ID: #${reportId}
                  </span>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:30px;">
                  
                  <!-- Greeting -->
                  <h2 style="color:#2c3e50; font-size:22px; font-weight:600; margin:0 0 10px 0;">
                    Dear ${report.contactName || "Valued Reporter"},
                  </h2>
                  <p style="color:#5a6c7d; font-size:15px; line-height:1.6; margin:0 0 20px 0;">
                    We are writing to inform you of an important update regarding your missing person report. Your case remains a priority, and we are committed to keeping you informed throughout this process.
                  </p>

                  <!-- Case Information -->
                  <table border="0" cellpadding="10" cellspacing="0" width="100%" bgcolor="#f8f9fa" style="border:1px solid #dee2e6; border-radius:12px; margin-bottom:20px;">
                    <tr>
                      <td colspan="3" style="font-size:16px; color:#2c3e50; font-weight:600; padding:10px 15px;">
                        👤 Case Information
                      </td>
                    </tr>
                    <tr>
                      <td valign="top" width="33%" style="background:#ffffff; border-left:4px solid #6f42c1; border-radius:6px; padding:10px;">
                        <p style="margin:0; font-size:12px; color:#6c757d; font-weight:600; text-transform:uppercase;">Missing Person</p>
                        <p style="margin:5px 0 0 0; font-size:15px; font-weight:700; color:#2c3e50;">${
                          report.fullName
                        }</p>
                      </td>
                      <td valign="top" width="33%" style="background:#ffffff; border-left:4px solid #17a2b8; border-radius:6px; padding:10px;">
                        <p style="margin:0; font-size:12px; color:#6c757d; font-weight:600; text-transform:uppercase;">Report Filed</p>
                        <p style="margin:5px 0 0 0; font-size:15px; font-weight:700; color:#2c3e50;">
                          ${
                            report.reportDate
                              ? new Date(report.reportDate).toLocaleDateString(
                                  "en-US",
                                  { timeZone: "Asia/Karachi" }
                                )
                              : "N/A"
                          }
                        </p>
                      </td>
                      <td valign="top" width="33%" style="background:#ffffff; border-left:4px solid #28a745; border-radius:6px; padding:10px;">
                        <p style="margin:0; font-size:12px; color:#6c757d; font-weight:600; text-transform:uppercase;">Case Officer</p>
                        <p style="margin:5px 0 0 0; font-size:15px; font-weight:700; color:#2c3e50;">${
                          report.assignedOfficer || "Support Team"
                        }</p>
                      </td>
                    </tr>
                  </table>

                  <!-- Status Update -->
                  <table border="0" cellpadding="15" cellspacing="0" width="100%" style="border-radius:12px; border:2px solid ${
                    urgencyLevel === "high"
                      ? "#28a745"
                      : urgencyLevel === "medium"
                      ? "#ffc107"
                      : "#6c757d"
                  }; margin-bottom:20px;" bgcolor="${
    urgencyLevel === "high"
      ? "#d1ecf1"
      : urgencyLevel === "medium"
      ? "#fff3cd"
      : "#e2e3e5"
  }">
                    <tr>
                      <td>
                        <p style="font-size:20px; font-weight:600; margin:0 0 10px 0; color:${
                          urgencyLevel === "high"
                            ? "#155724"
                            : urgencyLevel === "medium"
                            ? "#856404"
                            : "#495057"
                        };">${statusIcon} Case Status Changed</p>
                        <p style="margin:0; font-size:18px; font-weight:700; color:#2c3e50;">
                          ${status} <span style="background:${
    urgencyLevel === "high"
      ? "#28a745"
      : urgencyLevel === "medium"
      ? "#ffc107"
      : "#6c757d"
  }; color:#fff; padding:2px 8px; font-size:12px; border-radius:6px; margin-left:6px;">${formattedDate}</span>
                        </p>
                      </td>
                    </tr>
                  </table>

                  <!-- Rest of your blocks (Attached Report, Next Steps, Support, Footer) -->
                  <!-- ⚠️ These sections stay same, only keep them wrapped inside <table> instead of divs to make Gmail happy -->
                  <!-- I can expand and adapt them too in same table-based safe format if you want -->
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" bgcolor="#2c3e50" style="padding:25px; color:#ffffff;">
                  <h4 style="margin:0; font-size:18px; font-weight:600;">Find Me Pakistan</h4>
                  <p style="margin:5px 0 15px 0; font-size:14px; color:#bdc3c7;">Missing Person Support & Recovery Services</p>
                  <p style="margin:0; font-size:12px; color:#95a5a6;">
                    Police Emergency: <a href="tel:15" style="color:#e74c3c; text-decoration:none;">15</a> | 
                    Support Helpline: <a href="tel:+92-XXX-XXXXXXX" style="color:#3498db; text-decoration:none;">+92-XXX-XXXXXXX</a><br>
                    Email: <a href="mailto:${
                      process.env.EMAIL_USER
                    }" style="color:#3498db; text-decoration:none;">${
    process.env.EMAIL_USER
  }</a>
                  </p>
                  <p style="margin:15px 0 0 0; font-size:11px; color:#7f8c8d;">
                    © 2025 Find Me Pakistan. All rights reserved.<br/>
                    Report ID: <strong>${reportId}</strong> | Sent to: <strong>${
    report.contactEmail
  }</strong><br/>
                    Generated: ${formattedDate} at ${formattedTime} (PKT).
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

`;

  await sendEmail({
    from: `"Find Me Pakistan - Missing Person Division" <${process.env.EMAIL_USER}>`,
    to: report.contactEmail,
    subject,
    text: `
MISSING PERSON REPORT STATUS UPDATE
===================================

Dear ${report.contactName || "Valued Reporter"},

We are writing to inform you of an important update regarding your missing person report.

CASE INFORMATION:
- Missing Person: ${report.fullName}
- Report ID: #${reportId}
- Filed Date: ${
      report.reportDate
        ? new Date(report.reportDate).toLocaleDateString("en-US", {
            timeZone: "Asia/Karachi",
          })
        : "N/A"
    }
- Case Officer: ${report.assignedOfficer || "Support Team"}

STATUS UPDATE:
Previous Status: [Previous status information]
NEW STATUS: ${status}
Updated On: ${formattedDate} at ${formattedTime} (PKT)

ATTACHED DOCUMENTS:
A detailed report summary has been attached to this email (Report_${report.fullName.replace(
      /\s+/g,
      "_"
    )}_${reportId}.pdf) containing:
- Complete case timeline and status history
- Investigation details and findings  
- Contact information for relevant authorities
- Next steps and recommendations

WHAT'S NEXT:
✓ We will continue to keep you updated on any developments
✓ Contact us if you have additional information to share
✓ Call 15 for immediate police assistance if needed

NEED SUPPORT?
Our team is available 24/7 to assist you during this challenging time:
- Email: ${process.env.EMAIL_USER}
- Emergency Hotline: +92-XXX-XXXXXXX
- Case Reference: ${reportId}

We understand this is a difficult time, and we are committed to providing you with the support and information you need.

Best regards,
Find Me Pakistan - Missing Person Support Division

---
CONFIDENTIAL: This email contains sensitive information related to missing person case ${reportId}. 
Please keep this information secure and contact us immediately if you have any concerns.

© 2025 Find Me Pakistan. All rights reserved.
Emergency Police: 15 | Support: ${process.env.EMAIL_USER}
  `,
    html: htmlContent,
    attachments: [
      {
        filename: `Report_${report.fullName.replace(
          /\s+/g,
          "_"
        )}_${reportId}.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });
}

module.exports = sendReportUpdate;
