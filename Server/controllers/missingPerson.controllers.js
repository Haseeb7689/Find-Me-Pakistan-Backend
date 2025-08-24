const { MissingPerson } = require("../schema/mongose.model");
const {
  sendMissingPersonAlert,
} = require("../utils/EmailsLayout/notifyAdminNewPost");

const createMissingPerson = async (req, res) => {
  try {
    const {
      fullName,
      age,
      gender,
      lastSeenDate,
      lastSeenLocation,
      physicalDescription,
      clothingDescription,
      additionalInfo,
      contactName,
      contactPhone,
      contactEmail,
    } = req.body;

    const userId = req.userId;

    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map((file) => ({
        data: file.buffer.toString("base64"),
        contentType: file.mimetype,
      }));
    }

    const newPerson = new MissingPerson({
      fullName,
      age,
      gender,
      lastSeenDate,
      lastSeenLocation,
      physicalDescription,
      clothingDescription,
      additionalInfo,
      contactName,
      contactPhone,
      contactEmail,
      userId,
      images,
    });

    await newPerson.save();

    await sendMissingPersonAlert(newPerson.toObject());

    const newPersonObj = newPerson.toObject();
    const { userId: _, ...personData } = newPersonObj;

    res.status(201).json({
      success: true,
      message: "Missing Person Created, PDF Generated & Admin Notified",
      data: {
        ...personData,
        images: newPerson.images.map((img) => ({
          url: `data:${img.contentType};base64,${img.data}`,
          contentType: img.contentType,
        })),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getAllMissingPersons = async (req, res) => {
  try {
    const persons = await MissingPerson.find().sort({ createdAt: -1 });

    const personsWithImages = persons.map((person) => {
      const images = person.images.map((img) => ({
        url: `data:${img.contentType};base64,${img.data.toString("base64")}`,
        contentType: img.contentType,
      }));

      const { reportStatus, ...personData } = person.toObject();

      return {
        ...personData,
        images,
      };
    });

    res.json({
      success: true,
      data: personsWithImages,
      message: "Missing Persons Retrieved",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getMissingPersonById = async (req, res) => {
  try {
    const person = await MissingPerson.findById(req.params.id);

    if (!person) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    const images = person.images.map((img) => ({
      url: `data:${img.contentType};base64,${img.data.toString("base64")}`,
      contentType: img.contentType,
    }));

    const { reportStatus, ...personData } = person.toObject();

    const personWithImages = {
      ...personData,
      images,
    };

    res.json({
      success: true,
      data: personWithImages,
      message: "Missing Person Retrieved",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

//Your Posts
const getUserMissingPersonsPosts = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const persons = await MissingPerson.find({ userId }).sort({
      createdAt: -1,
    });

    const formattedPersons = persons.map((person) => {
      const { userId, ...personData } = person.toObject();
      return {
        ...personData,
        images: person.images.map((img) => ({
          url: `data:${img.contentType};base64,${img.data}`,
          contentType: img.contentType,
        })),
      };
    });

    res.status(200).json({
      success: true,
      data: formattedPersons,
      message: "Your missing persons retrieved successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const deleteMissingPerson = async (req, res) => {
  try {
    const deleted = await MissingPerson.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Not found or you are not authorized",
      });
    }

    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createMissingPerson,
  getAllMissingPersons,
  getMissingPersonById,
  getUserMissingPersonsPosts,
  deleteMissingPerson,
};
