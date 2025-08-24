const mongoose = require("mongoose");

const registerSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    default: "user",
  },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },
});

const missingPersonSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    lastSeenDate: {
      type: Date,
      required: true,
    },
    lastSeenLocation: {
      type: String,
      required: true,
    },
    physicalDescription: {
      type: String,
      required: true,
    },
    clothingDescription: {
      type: String,
      required: true,
    },
    additionalInfo: {
      type: String,
      required: true,
    },
    contactName: {
      type: String,
      required: true,
    },
    contactPhone: {
      type: String,
      required: true,
    },
    contactEmail: {
      type: String,
      required: true,
    },
    images: [
      {
        data: Buffer,
        contentType: String,
      },
    ],
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      required: true,
    },
    reportStatus: {
      type: String,
      enum: ["under review", "in progress", "resolved"],
      default: "under review",
    },
  },
  { timestamps: true }
);

const sightingSchema = new mongoose.Schema(
  {
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      required: true,
    },
    relatedReport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MissingPerson",
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    clothing: {
      type: String,
      required: true,
    },
    wasInHospital: {
      type: String,
      enum: ["Yes", "No"],
      required: true,
    },
    wasWithSomeone: {
      type: String,
      enum: ["Yes", "No"],
      required: true,
    },
    additionalInfo: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const MissingPerson = mongoose.model("MissingPerson", missingPersonSchema);
const Register = mongoose.model("Register", registerSchema);
const Sighting = mongoose.model("Sighting", sightingSchema);

module.exports = { Register, MissingPerson, Sighting };
