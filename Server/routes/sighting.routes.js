const express = require("express");
const sightingRouter = express.Router();

const {
  createSighting,
  getSightingsByReport,
} = require("../controllers/sighting.controllers");
const authMiddleware = require("../middleware/auth.middleware");

sightingRouter.post("/:relatedReport", authMiddleware, createSighting);
// sightingRouter.get("/:reportId", authMiddleware, getSightingsByReport);

module.exports = sightingRouter;
