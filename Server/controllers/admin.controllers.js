const { MissingPerson, Sighting } = require("../schema/mongose.model");
const mongoose = require("mongoose");
const { Register } = require("../schema/mongose.model");
const sendReportUpdate = require("../utils/EmailsLayout/statusUpdate");
const sendDeletionNoticeEmail = require("../utils/EmailsLayout/deleteReport");
const sendAccountDeletionEmail = require("../utils/EmailsLayout/accountDeletion");

const updateReportStatusController = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID format",
      });
    }
    const report = await MissingPerson.findById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    report.reportStatus = status;
    await report.save();

    await sendReportUpdate(report, status);

    res.json({
      success: true,
      data: report,
      message: "Status updated successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteReportController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID format",
      });
    }

    const report = await MissingPerson.findById(id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    await report.deleteOne();

    await sendDeletionNoticeEmail(report);

    res.json({
      success: true,
      message: "Report deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteUserController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID format",
      });
    }

    const user = await Register.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const userReports = await MissingPerson.find({ userId: user._id });

    const reportIds = userReports.map((report) => report._id);

    await Sighting.deleteMany({ relatedReport: { $in: reportIds } });
    await MissingPerson.deleteMany({ userId: user._id });
    await user.deleteOne();

    await sendAccountDeletionEmail(user);
    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  updateReportStatusController,
  deleteReportController,
  deleteUserController,
};
