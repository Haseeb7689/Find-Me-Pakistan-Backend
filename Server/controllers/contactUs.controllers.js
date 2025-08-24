const sendContactEmails = require("../utils/EmailsLayout/contactUsEmailLayout");
const sendEmail = require("../utils/sendEmail");

const contactFormController = async (req, res) => {
  try {
    const { name, email, subject, phone, message } = req.body;
    if (!name || !email || !subject || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    await sendContactEmails({ name, email, phone, subject, message });

    res.status(200).json({
      success: true,
      message:
        "Your message has been sent successfully. We will get back to you soon.",
    });
  } catch (err) {
    console.error("Contact form error:", err);
    res.status(500).json({
      success: false,
      message: "Error sending your message",
      error: err.message,
    });
  }
};

module.exports = contactFormController;
