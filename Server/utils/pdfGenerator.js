const PDFDocument = require("pdfkit");

const generateMissingPersonPDF = async (person = {}) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 0,
        size: "A4",
        bufferPages: true,
      });

      const buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => resolve(Buffer.concat(buffers)));
      doc.on("error", (err) => reject(err));

      const leftMargin = 70;
      const rightMargin = 50;
      const headerHeight = 80;
      const footerHeight = 50;
      const pageWidth = doc.page.width;
      const pageHeight = doc.page.height;
      const contentWidth = pageWidth - leftMargin - rightMargin;
      const systemName =
        "Missing Person Sighting Alert System — Confidential Report";

      const primaryColor = "#1b4332";
      const sectionColor1 = "#1b4332";
      const sectionColor2 = "#c2410c";
      const sectionColor3 = "#0c4a6e";
      const sectionColor4 = "#7f1d1d";
      const textColor = "#333333";

      const checkPageBreak = (requiredHeight = 50) => {
        if (doc.y + requiredHeight > pageHeight - footerHeight - 20) {
          doc.addPage();
          doc.y = headerHeight + 30;
          return true;
        }
        return false;
      };

      const addSectionHeader = (title, color) => {
        checkPageBreak(60);

        doc
          .font("Helvetica-Bold")
          .fontSize(14)
          .fillColor(color)
          .text(title, leftMargin, doc.y);

        doc
          .moveTo(leftMargin, doc.y + 5)
          .lineTo(pageWidth - rightMargin, doc.y + 5)
          .strokeColor(color)
          .lineWidth(1.5)
          .stroke();

        doc.moveDown(1);
      };

      const addKeyValue = (key, value, options = {}) => {
        checkPageBreak(25);

        const startY = doc.y;

        doc
          .font("Helvetica-Bold")
          .fontSize(11)
          .fillColor("black")
          .text(`${key}:`, leftMargin, startY, { continued: true });

        doc.font("Helvetica").fontSize(11).fillColor(textColor);

        if (options.wrap && value && value.length > 50) {
          doc.text(` ${value || "N/A"}`, {
            width: contentWidth - 120,
            align: "left",
          });
        } else {
          doc.text(` ${value || "N/A"}`);
        }

        doc.moveDown(0.3);
      };

      doc.y = headerHeight + 30;

      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor("black")
        .text("Case Reference:", leftMargin, doc.y, { continued: true });
      doc
        .font("Helvetica")
        .fontSize(12)
        .text(` ${person.caseId || "Not Assigned"}`);

      doc
        .moveTo(leftMargin, doc.y + 10)
        .lineTo(pageWidth - rightMargin, doc.y + 10)
        .strokeColor(primaryColor)
        .lineWidth(2)
        .stroke();

      doc.moveDown(2);

      addSectionHeader("Missing Person Details", sectionColor1);

      const personDetails = [
        ["Full Name", person.fullName],
        ["Age", person.age],
        ["Gender", person.gender],
        ["Last Seen Date", person.lastSeenDate],
        ["Last Seen Location", person.lastSeenLocation],
      ];

      personDetails.forEach(([label, value]) => {
        addKeyValue(label, value);
      });

      doc.moveDown(1.5);

      addSectionHeader("Physical & Clothing Description", sectionColor2);

      const descDetails = [
        ["Physical Description", person.physicalDescription],
        ["Clothing Description", person.clothingDescription],
        ["Additional Info", person.additionalInfo],
      ];

      descDetails.forEach(([label, value]) => {
        addKeyValue(label, value, { wrap: true });
      });

      doc.moveDown(1.5);

      addSectionHeader("Contact Information", sectionColor3);

      const contactDetails = [
        ["Contact Person", person.contactName],
        ["Phone", person.contactPhone],
        ["Email", person.contactEmail],
      ];

      contactDetails.forEach(([label, value]) => {
        addKeyValue(label, value);
      });

      doc.moveDown(1.5);

      addSectionHeader("Immediate Action Required", sectionColor4);

      checkPageBreak(100);

      const actionItems = [
        "Contact reporting party immediately for additional details",
        "Dispatch search team to reported location",
        "Coordinate with local authorities if not already involved",
        "Update missing person status and notify family/contacts",
      ];

      doc.font("Helvetica").fontSize(11).fillColor("black");

      actionItems.forEach((item, index) => {
        checkPageBreak(25);
        doc.text(`${index + 1}. ${item}`, leftMargin, doc.y, {
          width: contentWidth,
          align: "left",
        });
        doc.moveDown(0.4);
      });

      const range = doc.bufferedPageRange();
      const pageCount = range.count;

      for (let i = 0; i < pageCount; i++) {
        doc.switchToPage(i);

        doc.save();
        const cx = pageWidth / 2;
        const cy = pageHeight / 2;
        doc.translate(cx, cy);
        doc.rotate(45);
        doc.opacity(0.08);
        doc
          .fillColor("grey")
          .font("Helvetica-Bold")
          .fontSize(50)
          .text("CONFIDENTIAL", -120, -20, {
            width: 240,
            align: "center",
          });
        doc.restore();

        doc.rect(0, 0, pageWidth, headerHeight).fill(primaryColor);

        doc
          .fillColor("white")
          .font("Helvetica-Bold")
          .fontSize(18)
          .text("Missing Person Sighting Report", leftMargin, 25);

        doc
          .font("Helvetica")
          .fontSize(10)
          .text("Confidential Law Enforcement Document", leftMargin, 45);

        const generatedOn = `Generated: ${new Date().toLocaleDateString()}`;
        doc
          .font("Helvetica")
          .fontSize(10)
          .text(generatedOn, pageWidth - 150, 45, {
            width: 130,
            align: "right",
          });

        doc
          .font("Helvetica-Bold")
          .fontSize(12)
          .fillColor("#ff0000")
          .text("URGENT", pageWidth - 80, 25, {
            width: 60,
            align: "right",
          });

        const footerY = pageHeight - footerHeight;
        doc.rect(0, footerY, pageWidth, footerHeight).fill(primaryColor);

        doc
          .fillColor("white")
          .font("Helvetica")
          .fontSize(9)
          .text(systemName, leftMargin, footerY + 20, {
            width: contentWidth,
            align: "center",
          });

        const pageLabel = `Page ${i + 1} of ${pageCount}`;
        doc
          .font("Helvetica-Bold")
          .fontSize(9)
          .text(pageLabel, pageWidth - rightMargin - 60, footerY + 30, {
            width: 60,
            align: "right",
          });

        doc
          .font("Helvetica-Bold")
          .fontSize(8)
          .text("CONFIDENTIAL", leftMargin, footerY + 30);
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

const generateStatusUpdatePDF = async (report = {}, status = "") => {
  const currentStatus = status || report.reportStatus || "";
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 0,
        size: "A4",
        bufferPages: true,
      });

      const buffers = [];
      doc.on("data", buffers.push.bind(buffers));
      doc.on("end", () => resolve(Buffer.concat(buffers)));
      doc.on("error", (err) => reject(err));

      const leftMargin = 70;
      const rightMargin = 50;
      const headerHeight = 90;
      const footerHeight = 60;
      const pageWidth = doc.page.width;
      const pageHeight = doc.page.height;
      const contentWidth = pageWidth - leftMargin - rightMargin;

      const reportId = report.id || `FMP-${Date.now().toString().slice(-8)}`;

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

      const urgencyLevel = status?.toLowerCase().includes("resolved")
        ? "high"
        : status?.toLowerCase().includes("in progress")
        ? "medium"
        : "normal";

      const statusColors = {
        high: { primary: "#28a745", secondary: "#d4edda", text: "#155724" },
        medium: { primary: "#ffc107", secondary: "#fff3cd", text: "#856404" },
        normal: { primary: "#6c757d", secondary: "#e2e3e5", text: "#495057" },
      };

      const colors = statusColors[urgencyLevel];
      const primaryColor = "#1b4332";

      const checkPageBreak = (requiredHeight = 60) => {
        if (doc.y + requiredHeight > pageHeight - footerHeight - 20) {
          doc.addPage();
          doc.y = headerHeight + 20;
          return true;
        }
        return false;
      };

      const addSectionHeader = (title, color = primaryColor) => {
        checkPageBreak(60);

        doc
          .font("Helvetica-Bold")
          .fontSize(14)
          .fillColor(color)
          .text(title, leftMargin, doc.y);

        doc
          .moveTo(leftMargin, doc.y + 5)
          .lineTo(pageWidth - rightMargin, doc.y + 5)
          .strokeColor(color)
          .lineWidth(1.5)
          .stroke();

        doc.moveDown(1);
      };

      const addKeyValue = (key, value, options = {}) => {
        const { bold = false, wrap = true } = options;
        checkPageBreak(25);

        const startY = doc.y;

        doc
          .font("Helvetica-Bold")
          .fontSize(11)
          .fillColor("black")
          .text(`${key}:`, leftMargin, startY, { continued: true });

        const font = bold ? "Helvetica-Bold" : "Helvetica";
        doc.font(font).fontSize(11).fillColor("#333333");

        if (wrap && value && value.length > 50) {
          doc.text(` ${value || "N/A"}`, {
            width: contentWidth - 120,
            align: "left",
          });
        } else {
          doc.text(` ${value || "N/A"}`);
        }

        doc.moveDown(0.3);
      };

      doc.y = headerHeight + 20;

      checkPageBreak(80);

      const boxY = doc.y;
      doc
        .rect(leftMargin, boxY, contentWidth, 60)
        .fill(colors.secondary)
        .stroke();

      doc
        .fillColor(colors.text)
        .font("Helvetica-Bold")
        .fontSize(16)
        .text(`CASE STATUS UPDATE`, leftMargin + 15, boxY + 12);

      doc
        .font("Helvetica")
        .fontSize(12)
        .text(
          `Report #${reportId} - ${status.toUpperCase()}`,
          leftMargin + 15,
          boxY + 30
        )
        .text(
          `Updated: ${formattedDate} at ${formattedTime} (PKT)`,
          leftMargin + 15,
          boxY + 45
        );

      doc.y = boxY + 70;
      doc.moveDown(1);

      addSectionHeader("Case Information", primaryColor);
      addKeyValue("Report ID", `#${reportId}`, { bold: true });
      addKeyValue("Missing Person", report.fullName, { bold: true });
      addKeyValue("New Status", currentStatus, { bold: true });
      addKeyValue(
        "Status Updated",
        `${formattedDate} at ${formattedTime} (PKT)`
      );
      addKeyValue("Case Officer", report.assignedOfficer || "Support Team");

      doc.moveDown(1);

      addSectionHeader("Primary Contact", "#0c4a6e");
      addKeyValue("Contact Person", report.contactName, { bold: true });
      addKeyValue("Phone", report.contactPhone, { bold: true });
      addKeyValue("Email", report.contactEmail);

      doc.moveDown(1);

      addSectionHeader("Case Summary", "#c2410c");
      addKeyValue("Last Seen Date", report.lastSeenDate);
      addKeyValue("Last Seen Location", report.lastSeenLocation, {
        wrap: true,
      });
      addKeyValue(
        "Report Filed",
        report.reportDate
          ? new Date(report.reportDate).toLocaleDateString("en-US", {
              timeZone: "Asia/Karachi",
            })
          : "N/A"
      );

      doc.moveDown(1);

      addSectionHeader("Next Steps & Actions", "#7f1d1d");

      checkPageBreak(100);

      const actionItems = [
        "Case file has been updated with new status information",
        "All relevant stakeholders have been notified of the status change",
        "Continued monitoring and investigation as per protocol",
        "Regular updates will be provided as developments occur",
      ];

      doc.font("Helvetica").fontSize(11).fillColor("black");

      actionItems.forEach((item, index) => {
        checkPageBreak(25);
        doc.text(`${index + 1}. ${item}`, leftMargin, doc.y, {
          width: contentWidth,
          align: "left",
        });
        doc.moveDown(0.4);
      });

      doc.moveDown(1);

      checkPageBreak(80);

      doc.rect(leftMargin, doc.y, contentWidth, 70).fill("#f8f9fa").stroke();

      doc
        .fillColor("#dc3545")
        .font("Helvetica-Bold")
        .fontSize(12)
        .text("EMERGENCY CONTACTS", leftMargin + 15, doc.y + 12);

      doc
        .fillColor("#333333")
        .font("Helvetica")
        .fontSize(10)
        .text("Police Emergency: 15", leftMargin + 15, doc.y + 8)
        .text(
          "Find Me Pakistan Support: +92-XXX-XXXXXXX",
          leftMargin + 15,
          doc.y + 3
        )
        .text(`Case Reference: #${reportId}`, leftMargin + 15, doc.y + 3)
        .text(
          `Email: ${process.env.EMAIL_USER || "noreply.app.findme@gmail.com"}`,
          leftMargin + 15,
          doc.y + 3
        );

      const range = doc.bufferedPageRange();
      for (let i = 0; i < range.count; i++) {
        doc.switchToPage(i);

        doc.save();
        doc.translate(pageWidth / 2, pageHeight / 2);
        doc.rotate(45);
        doc.opacity(0.08);
        doc
          .fillColor("#6c757d")
          .font("Helvetica-Bold")
          .fontSize(45)
          .text("STATUS UPDATE", -120, -15);
        doc.restore();

        doc.rect(0, 0, pageWidth, headerHeight).fill(primaryColor);

        doc
          .fillColor("white")
          .font("Helvetica-Bold")
          .fontSize(20)
          .text("FIND ME PAKISTAN", leftMargin, 18);

        doc
          .font("Helvetica")
          .fontSize(12)
          .text("Missing Person Status Update Report", leftMargin, 38)
          .text("Confidential Case Management Document", leftMargin, 58);

        doc
          .font("Helvetica-Bold")
          .fontSize(11)
          .text(urgencyLevel.toUpperCase(), pageWidth - leftMargin - 80, 22, {
            width: 80,
            align: "right",
          });

        doc
          .font("Helvetica")
          .fontSize(9)
          .text(`#${reportId}`, pageWidth - leftMargin - 100, 42, {
            width: 100,
            align: "right",
          })
          .text(formattedDate, pageWidth - leftMargin - 100, 58, {
            width: 100,
            align: "right",
          });

        const footerY = pageHeight - footerHeight;
        doc.rect(0, footerY, pageWidth, footerHeight).fill("#2c3e50");

        doc
          .fillColor("white")
          .font("Helvetica-Bold")
          .fontSize(12)
          .text(
            "Find Me Pakistan - Missing Person Support Division",
            leftMargin,
            footerY + 12
          );

        doc
          .font("Helvetica")
          .fontSize(9)
          .text(
            "Emergency: 15 | Support: +92-XXX-XXXXXXX | Email: noreply.app.findme@gmail.com",
            leftMargin,
            footerY + 28
          );

        doc
          .font("Helvetica-Bold")
          .fontSize(9)
          .text(
            `Page ${i + 1} of ${range.count}`,
            pageWidth - rightMargin - 60,
            footerY + 42,
            {
              width: 60,
              align: "right",
            }
          );

        doc
          .font("Helvetica-Bold")
          .fontSize(8)
          .text("CONFIDENTIAL", leftMargin, footerY + 42);
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};
module.exports = { generateMissingPersonPDF, generateStatusUpdatePDF };
