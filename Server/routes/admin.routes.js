const express = require("express");
const adminRoutes = express.Router();
const adminMiddleware = require("../middleware/admin.middleware");
const authMiddleware = require("../middleware/auth.middleware");
const {
  updateReportStatusController,
  deleteReportController,
  deleteUserController,
} = require("../controllers/admin.controllers");

adminRoutes.patch(
  "/update-status/:id",
  authMiddleware,
  adminMiddleware,
  updateReportStatusController
);

adminRoutes.delete(
  "/delete-report/:id",
  authMiddleware,
  adminMiddleware,
  deleteReportController
);

adminRoutes.delete(
  "/delete-user/:id",
  authMiddleware,
  adminMiddleware,
  deleteUserController
);

module.exports = adminRoutes;
