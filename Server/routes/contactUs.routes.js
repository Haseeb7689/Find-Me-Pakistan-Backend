const express = require("express");
const contactRouter = express.Router();
const contactFormController = require("../controllers/contactUs.controllers");

contactRouter.post("/", contactFormController);

module.exports = contactRouter;
