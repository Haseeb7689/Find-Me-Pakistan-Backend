const express = require("express");
const missingPPersonRouter = express.Router();
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage });
const authMiddleware = require("../middleware/auth.middleware");
const {
  createMissingPerson,
  getAllMissingPersons,
  getMissingPersonById,
  deleteMissingPerson,
  getUserMissingPersonsPosts,
} = require("../controllers/missingPerson.controllers");

missingPPersonRouter.post(
  "/",
  authMiddleware,
  upload.array("images", 5),
  createMissingPerson
);
missingPPersonRouter.delete("/:id", authMiddleware, deleteMissingPerson);
missingPPersonRouter.get("/", getAllMissingPersons);
missingPPersonRouter.get(
  "/your-posts",
  authMiddleware,
  getUserMissingPersonsPosts
);
missingPPersonRouter.get("/:id", getMissingPersonById);

module.exports = missingPPersonRouter;
