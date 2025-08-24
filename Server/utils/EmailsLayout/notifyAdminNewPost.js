const { generateMissingPersonPDF } = require("../pdfGenerator");
const sendEmail = require("../sendEmail");

async function sendMissingPersonAlert(newPerson) {
  const person = newPerson.toObject ? newPerson.toObject() : newPerson;

  const {
    fullName,
    age,
    gender,
    lastSeenDate,
    lastSeenLocation,
    contactName,
    contactPhone,
    contactEmail,
  } = person;
  const pdfBuffer = await generateMissingPersonPDF(person);
  await sendEmail({
    from: `"Missing Person Alert System" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `🚨 URGENT: Missing Person Report - ${fullName}`,
    text: `
URGENT MISSING PERSON ALERT

A new missing person report has been submitted requiring immediate attention.

MISSING PERSON DETAILS:
Name: ${fullName}
Age: ${age} years old
Gender: ${gender}
Last Seen: ${lastSeenDate} at ${lastSeenLocation}

CONTACT INFORMATION:
Reporting Person: ${contactName}
Phone: ${contactPhone}
Email: ${contactEmail}

This report was submitted on ${new Date().toLocaleString()} and requires urgent review.
Please see the attached PDF for complete details and documentation.

Time is critical in missing person cases. Please process this report immediately.
  `,
    html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Missing Person Alert</title>
      <style>
        /* Mobile-first responsive design */
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
          line-height: 1.6;
          color: #333333;
          background-color: #f8f9fa;
        }
        
        .email-container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .header {
          background: linear-gradient(135deg, #dc3545, #c82333);
          color: white;
          padding: 20px;
          text-align: center;
          position: relative;
        }
        
        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
          opacity: 0.3;
        }
        
        .header-content {
          position: relative;
          z-index: 1;
        }
        
        .alert-icon {
          font-size: 2.5em;
          margin-bottom: 10px;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .header h1 {
          font-size: 1.8em;
          margin-bottom: 5px;
          font-weight: 700;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
        }
        
        .header p {
          font-size: 1em;
          opacity: 0.95;
          font-weight: 400;
        }
        
        .content {
          padding: 30px 20px;
        }
        
        .urgent-notice {
          background: linear-gradient(135deg, #fff3cd, #ffeaa7);
          border-left: 5px solid #ffc107;
          padding: 15px;
          margin-bottom: 25px;
          border-radius: 0 5px 5px 0;
          box-shadow: 0 2px 5px rgba(255, 193, 7, 0.2);
        }
        
        .urgent-notice strong {
          color: #856404;
          font-weight: 600;
        }
        
        .person-details {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 25px;
          border: 1px solid #e9ecef;
        }
        
        .section-title {
          color: #dc3545;
          font-size: 1.3em;
          font-weight: 700;
          margin-bottom: 15px;
          padding-bottom: 8px;
          border-bottom: 2px solid #dc3545;
          display: flex;
          align-items: center;
        }
        
        .section-title::before {
          content: '👤';
          margin-right: 8px;
          font-size: 1.2em;
        }
        
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
        }
        
        .detail-item {
          display: flex;
          flex-direction: column;
          padding: 10px 0;
          border-bottom: 1px solid #e9ecef;
        }
        
        .detail-item:last-child {
          border-bottom: none;
        }
        
        .detail-label {
          font-weight: 600;
          color: #495057;
          font-size: 0.9em;
          margin-bottom: 4px;
        }
        
        .detail-value {
          font-size: 1.1em;
          color: #212529;
          font-weight: 500;
        }
        
        .contact-section {
          background: #e3f2fd;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 25px;
          border: 1px solid #bbdefb;
        }
        
        .contact-section .section-title {
          color: #1976d2;
          border-bottom-color: #1976d2;
        }
        
        .contact-section .section-title::before {
          content: '📞';
        }
        
        .timestamp {
          background: #fff;
          border: 2px solid #28a745;
          border-radius: 8px;
          padding: 15px;
          text-align: center;
          margin-bottom: 25px;
        }
        
        .timestamp strong {
          color: #28a745;
          font-weight: 700;
        }
        
        .attachment-notice {
          background: linear-gradient(135deg, #d1ecf1, #b8daff);
          border-left: 5px solid #17a2b8;
          padding: 15px;
          margin-bottom: 20px;
          border-radius: 0 5px 5px 0;
          display: flex;
          align-items: center;
        }
        
        .attachment-notice::before {
          content: '📎';
          font-size: 1.5em;
          margin-right: 10px;
        }
        
        .footer {
          background: #343a40;
          color: white;
          padding: 20px;
          text-align: center;
        }
        
        .footer p {
          margin-bottom: 8px;
          opacity: 0.9;
        }
        
        .priority-badge {
          display: inline-block;
          background: #dc3545;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8em;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-left: 10px;
        }
        
        /* Tablet styles */
        @media screen and (min-width: 768px) {
          .detail-grid {
            grid-template-columns: 1fr 1fr;
          }
          
          .detail-item {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
          
          .detail-label {
            margin-bottom: 0;
            flex: 1;
          }
          
          .detail-value {
            flex: 1;
            text-align: right;
          }
          
          .content {
            padding: 40px 30px;
          }
        }
        
        /* Desktop styles */
        @media screen and (min-width: 1024px) {
          .header {
            padding: 30px;
          }
          
          .header h1 {
            font-size: 2.2em;
          }
          
          .alert-icon {
            font-size: 3em;
          }
        }
        
        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
          body {
            background-color: #1a1a1a;
            color: #ffffff;
          }
          
          .email-container {
            background-color: #2d2d2d;
          }
          
          .person-details {
            background: #3a3a3a;
            border-color: #4a4a4a;
          }
          
          .detail-item {
            border-bottom-color: #4a4a4a;
          }
          
          .timestamp {
            background: #3a3a3a;
          }
        }
        
        /* High contrast mode */
        @media (prefers-contrast: high) {
          .header {
            background: #000000;
          }
          
          .section-title {
            color: #000000;
          }
        }
        
        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .alert-icon {
            animation: none;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <div class="header-content">
            <div class="alert-icon">🚨</div>
            <h1>MISSING PERSON ALERT<span class="priority-badge">URGENT</span></h1>
            <p>Immediate Administrative Attention Required</p>
          </div>
        </div>
        
        <div class="content">
          <div class="urgent-notice">
            <strong>⚠️ TIME CRITICAL:</strong> A new missing person report has been submitted and requires immediate processing. Every minute counts in missing person cases.
          </div>
          
          <div class="timestamp">
            <strong>Report Submitted:</strong> ${new Date().toLocaleString(
              "en-US",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZoneName: "short",
              }
            )}
          </div>
          
          <div class="person-details">
            <h2 class="section-title">Missing Person Information</h2>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Full Name:</span>
                <span class="detail-value">${fullName}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Age:</span>
                <span class="detail-value">${age} years old</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Gender:</span>
                <span class="detail-value">${gender}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Last Seen Date:</span>
                <span class="detail-value">${new Date(
                  lastSeenDate
                ).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
              </div>
              <div class="detail-item" style="grid-column: 1 / -1;">
                <span class="detail-label">Last Known Location:</span>
                <span class="detail-value">${lastSeenLocation}</span>
              </div>
            </div>
          </div>
          
          <div class="contact-section">
            <h2 class="section-title">Reporting Party Contact</h2>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Contact Name:</span>
                <span class="detail-value">${contactName}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Phone Number:</span>
                <span class="detail-value"><a href="tel:${contactPhone}" style="color: #1976d2; text-decoration: none;">${contactPhone}</a></span>
              </div>
              <div class="detail-item" style="grid-column: 1 / -1;">
                <span class="detail-label">Email Address:</span>
                <span class="detail-value"><a href="mailto:${contactEmail}" style="color: #1976d2; text-decoration: none;">${contactEmail}</a></span>
              </div>
            </div>
          </div>
          
          <div class="attachment-notice">
            <div>
              <strong>Complete Documentation Attached</strong><br>
              <span style="color: #0c5460;">A comprehensive PDF report with full details, photographs, and additional information is attached to this email.</span>
            </div>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Missing Person Alert System</strong></p>
          <p>This is an automated alert generated by the Missing Person Reporting System</p>
          <p style="font-size: 0.9em; opacity: 0.8;">Please process this report immediately and confirm receipt</p>
        </div>
      </div>
    </body>
    </html>
  `,
    attachments: [
      {
        filename: `Missing_Person_Report_${fullName.replace(/\s+/g, "_")}_${
          new Date().toISOString().split("T")[0]
        }.pdf`,
        content: pdfBuffer,
        contentType: "application/pdf",
      },
    ],
  });
}

module.exports = {
  sendMissingPersonAlert,
};
