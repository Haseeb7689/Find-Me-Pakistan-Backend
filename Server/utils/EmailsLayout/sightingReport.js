const sendEmail = require("../sendEmail");

async function sendSightingAlert({
  reportExists,
  reportingUser,
  location,
  clothing,
  wasInHospital,
  wasWithSomeone,
  additionalInfo,
}) {
  await sendEmail({
    from: `"Missing Person Sighting Alert" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `👀 URGENT SIGHTING: ${reportExists.fullName} - Requires Immediate Action`,
    text: `
URGENT SIGHTING REPORT

A credible sighting has been reported for missing person ${
      reportExists.fullName
    }.

SIGHTING DETAILS:
Missing Person: ${reportExists.fullName}
Reported By: ${reportingUser.name} (${reportingUser.email})
Location: ${location}
Date/Time of Sighting: ${new Date().toLocaleString()}

DESCRIPTION:
Clothing: ${clothing}
Was in Hospital: ${wasInHospital.toLowerCase() === "yes" ? "Yes" : "No"}
Was with Someone: ${wasWithSomeone.toLowerCase() === "yes" ? "Yes" : "No"}
Additional Information: ${
      additionalInfo || "No additional information provided"
    }

This sighting report was submitted on ${new Date().toLocaleString()} and requires immediate verification and follow-up action.

Please contact the reporting party immediately to gather additional details and coordinate search efforts.
  `,
    html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Missing Person Sighting Alert</title>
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
          box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .header {
          background: linear-gradient(135deg, #28a745, #20c997);
          color: white;
          padding: 20px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .header::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: repeating-linear-gradient(
            45deg,
            transparent,
            transparent 10px,
            rgba(255, 255, 255, 0.05) 10px,
            rgba(255, 255, 255, 0.05) 20px
          );
          animation: shimmer 3s linear infinite;
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        
        .header-content {
          position: relative;
          z-index: 1;
        }
        
        .sighting-icon {
          font-size: 2.5em;
          margin-bottom: 10px;
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        
        .header h1 {
          font-size: 1.8em;
          margin-bottom: 5px;
          font-weight: 700;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        }
        
        .header p {
          font-size: 1em;
          opacity: 0.95;
          font-weight: 400;
        }
        
        .content {
          padding: 30px 20px;
        }
        
        .priority-notice {
          background: linear-gradient(135deg, #fff3cd, #ffeaa7);
          border: 2px solid #ffc107;
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 25px;
          position: relative;
          overflow: hidden;
        }
        
        .priority-notice::before {
          content: '⚡';
          position: absolute;
          top: 10px;
          right: 15px;
          font-size: 1.5em;
          opacity: 0.7;
        }
        
        .priority-notice strong {
          color: #856404;
          font-weight: 700;
          font-size: 1.1em;
        }
        
        .missing-person-info {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-left: 5px solid #28a745;
          border-radius: 0 8px 8px 0;
          padding: 20px;
          margin-bottom: 25px;
          box-shadow: 0 2px 8px rgba(40, 167, 69, 0.1);
        }
        
        .section-title {
          font-size: 1.3em;
          font-weight: 700;
          margin-bottom: 15px;
          padding-bottom: 8px;
          border-bottom: 2px solid #28a745;
          display: flex;
          align-items: center;
          color: #28a745;
        }
        
        .section-title.sighting-title::before {
          content: '👁️';
          margin-right: 8px;
          font-size: 1.2em;
        }
        
        .section-title.reporter-title::before {
          content: '👤';
          margin-right: 8px;
          font-size: 1.2em;
        }
        
        .section-title.details-title::before {
          content: '📍';
          margin-right: 8px;
          font-size: 1.2em;
        }
        
        .missing-person-card {
          background: white;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border: 1px solid #e9ecef;
        }
        
        .person-name {
          font-size: 1.4em;
          font-weight: 700;
          color: #dc3545;
          margin-bottom: 5px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          margin-top: 15px;
        }
        
        .detail-item {
          display: flex;
          flex-direction: column;
          padding: 12px 0;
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
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }
        
        .detail-value {
          font-size: 1.1em;
          color: #212529;
          font-weight: 500;
        }
        
        .detail-value.highlight {
          color: #28a745;
          font-weight: 600;
        }
        
        .reporter-section {
          background: linear-gradient(135deg, #e3f2fd, #bbdefb);
          border-left: 5px solid #2196f3;
          border-radius: 0 8px 8px 0;
          padding: 20px;
          margin-bottom: 25px;
        }
        
        .reporter-section .section-title {
          color: #1976d2;
          border-bottom-color: #1976d2;
        }
        
        .sighting-details {
          background: linear-gradient(135deg, #fff8e1, #ffecb3);
          border-left: 5px solid #ff9800;
          border-radius: 0 8px 8px 0;
          padding: 20px;
          margin-bottom: 25px;
        }
        
        .sighting-details .section-title {
          color: #f57c00;
          border-bottom-color: #f57c00;
        }
        
        .timestamp-card {
          background: linear-gradient(135deg, #e8f5e8, #c8e6c9);
          border: 2px solid #28a745;
          border-radius: 8px;
          padding: 15px;
          text-align: center;
          margin-bottom: 25px;
          position: relative;
        }
        
        .timestamp-card::before {
          content: '🕐';
          position: absolute;
          top: 15px;
          left: 15px;
          font-size: 1.2em;
        }
        
        .timestamp-card strong {
          color: #28a745;
          font-weight: 700;
          font-size: 1.1em;
        }
        
        .action-required {
          background: linear-gradient(135deg, #ffebee, #ffcdd2);
          border: 2px solid #f44336;
          border-radius: 8px;
          padding: 20px;
          margin-bottom: 20px;
          text-align: center;
          position: relative;
        }
        
        .action-required::before {
          content: '🚀';
          position: absolute;
          top: 15px;
          right: 15px;
          font-size: 1.5em;
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        
        .action-required h3 {
          color: #d32f2f;
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .footer {
          background: linear-gradient(135deg, #37474f, #263238);
          color: white;
          padding: 20px;
          text-align: center;
        }
        
        .footer p {
          margin-bottom: 8px;
          opacity: 0.9;
        }
        
        .status-badge {
          display: inline-block;
          background: #28a745;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8em;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-left: 10px;
          animation: glow 2s infinite alternate;
        }
        
        @keyframes glow {
          from { box-shadow: 0 0 5px rgba(40, 167, 69, 0.5); }
          to { box-shadow: 0 0 20px rgba(40, 167, 69, 0.8); }
        }
        
        .contact-link {
          color: #1976d2;
          text-decoration: none;
          font-weight: 600;
          padding: 2px 4px;
          border-radius: 3px;
          transition: background-color 0.2s ease;
        }
        
        .contact-link:hover {
          background-color: rgba(25, 118, 210, 0.1);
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
          
          .header {
            padding: 25px;
          }
        }
        
        /* Desktop styles */
        @media screen and (min-width: 1024px) {
          .header {
            padding: 35px;
          }
          
          .header h1 {
            font-size: 2.2em;
          }
          
          .sighting-icon {
            font-size: 3em;
          }
          
          .content {
            padding: 50px 40px;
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
          
          .missing-person-card {
            background: #3a3a3a;
            border-color: #4a4a4a;
          }
          
          .detail-item {
            border-bottom-color: #4a4a4a;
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
          .sighting-icon,
          .action-required::before,
          .status-badge {
            animation: none;
          }
          
          .header::before {
            animation: none;
          }
        }
        
        /* Print styles */
        @media print {
          .header {
            background: #28a745 !important;
          }
          
          .email-container {
            box-shadow: none;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <div class="header-content">
            <div class="sighting-icon">👀</div>
            <h1>SIGHTING REPORTED<span class="status-badge">ACTIVE</span></h1>
            <p>Credible Missing Person Sighting Alert</p>
          </div>
        </div>
        
        <div class="content">
          <div class="priority-notice">
            <strong>🎯 IMMEDIATE ACTION REQUIRED:</strong> A credible sighting has been reported for a missing person. This lead requires immediate verification and follow-up investigation.
          </div>
          
          <div class="timestamp-card">
            <strong>Sighting Reported:</strong> ${new Date().toLocaleString(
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
          
          <div class="missing-person-info">
            <h2 class="section-title sighting-title">Missing Person Sighted</h2>
            <div class="missing-person-card">
              <div class="person-name">${reportExists.fullName}</div>
              <p style="color: #6c757d; font-style: italic;">This individual has been reported missing and has now been sighted</p>
            </div>
          </div>
          
          <div class="reporter-section">
            <h2 class="section-title reporter-title">Reporting Party Information</h2>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Reporter Name:</span>
                <span class="detail-value">${reportingUser.name}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Contact Email:</span>
                <span class="detail-value">
                  <a href="mailto:${
                    reportingUser.email
                  }" class="contact-link">${reportingUser.email}</a>
                </span>
              </div>
              <div class="detail-item" style="grid-column: 1 / -1;">
                <span class="detail-label">Reporting Status:</span>
                <span class="detail-value highlight">Credible Witness - Requires Immediate Contact</span>
              </div>
            </div>
          </div>
          
          <div class="sighting-details">
            <h2 class="section-title details-title">Sighting Details & Description</h2>
            <div class="detail-grid">
              <div class="detail-item">
                <span class="detail-label">Location Sighted:</span>
                <span class="detail-value">${location}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Time of Sighting:</span>
                <span class="detail-value">${new Date().toLocaleTimeString(
                  "en-US",
                  {
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZoneName: "short",
                  }
                )}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Clothing Description:</span>
                <span class="detail-value">${clothing}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Hospital Involvement:</span>
                <span class="detail-value ${
                  wasInHospital.toLowerCase() === "yes" ? "highlight" : ""
                }">${
      wasInHospital.toLowerCase() === "yes"
        ? "✅ Yes - Was in Hospital"
        : "❌ No - Not in Hospital"
    }</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Accompanied Status:</span>
                <span class="detail-value ${
                  wasWithSomeone.toLowerCase() === "yes" ? "highlight" : ""
                }">${
      wasWithSomeone.toLowerCase() === "yes"
        ? "✅ Yes - Was with Someone"
        : "❌ No - Was Alone"
    }</span>
              </div>
              <div class="detail-item" style="grid-column: 1 / -1;">
                <span class="detail-label">Additional Information:</span>
                <span class="detail-value">${
                  additionalInfo ||
                  "No additional information provided at this time"
                }</span>
              </div>
            </div>
          </div>
          
          <div class="action-required">
            <h3>🚨 IMMEDIATE ACTION REQUIRED</h3>
            <p><strong>Priority Tasks:</strong></p>
            <p>1. Contact reporting party immediately for additional details<br>
            2. Dispatch search team to reported location<br>
            3. Coordinate with local authorities if not already involved<br>
            4. Update missing person status and notify family/contacts</p>
          </div>
        </div>
        
        <div class="footer">
          <p><strong>Missing Person Sighting Alert System</strong></p>
          <p>This is an automated sighting alert generated by the Missing Person Reporting System</p>
          <p style="font-size: 0.9em; opacity: 0.8;">Time is critical - Please act on this sighting report immediately</p>
        </div>
      </div>
    </body>
    </html>
  `,
  });
}

module.exports = sendSightingAlert;
