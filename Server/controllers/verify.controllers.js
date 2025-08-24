const { Register } = require("../schema/mongose.model");
const sendWelcomeEmail = require("../utils/EmailsLayout/successVerifyEmail");

const verifyUser = async (req, res) => {
  try {
    const { token } = req.params;

    const user = await Register.findOne({ verificationToken: token });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired verification link",
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    await sendWelcomeEmail(user);

    res.json({
      success: true,
      message: "Account verified successfully. You can now log in.",
    });
  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({
      success: false,
      message: "Error verifying account",
      error: error.message,
    });
  }
};

module.exports = verifyUser;
