const {
  Register,
  MissingPerson,
  Sighting,
} = require("../schema/mongose.model");
const sendSightingAlert = require("../utils/EmailsLayout/sightingReport");

const sendEmail = require("../utils/sendEmail");

const createSighting = async (req, res) => {
  try {
    const { relatedReport } = req.params;
    const {
      location,
      clothing,
      wasInHospital,
      wasWithSomeone,
      additionalInfo,
    } = req.body;

    const _id = req.userId;

    const reportExists = await MissingPerson.findById(relatedReport);
    if (!reportExists) {
      return res.status(404).json({
        success: false,
        message: "Related missing person report not found",
      });
    }

    const reportingUser = await Register.findById(_id).select("name email");
    if (!reportingUser) {
      return res.status(404).json({
        success: false,
        message: "Reporting user not found",
      });
    }

    const newSighting = new Sighting({
      reportedBy: req.userId,
      relatedReport,
      location,
      clothing,
      wasInHospital,
      wasWithSomeone,
      additionalInfo,
    });

    await newSighting.save();

    await sendSightingAlert({
      reportExists,
      reportingUser,
      location,
      clothing,
      wasInHospital,
      wasWithSomeone,
      additionalInfo,
    });

    res.status(201).json({
      success: true,
      message: "Sighting report created successfully",
      data: newSighting,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error creating sighting report",
      error: err.message,
    });
  }
};

// const getSightingsByReport = async (req, res) => {
//   try {
//     const { reportId } = req.params;

//     const sightings = await Sighting.find({ relatedReport: reportId })
//       .populate("reportedBy", "name email")
//       .sort({ createdAt: -1 });

//     res.json({
//       success: true,
//       data: sightings,
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching sightings",
//       error: err.message,
//     });
//   }
// };

module.exports = { createSighting };
