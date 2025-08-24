const express = require("express");
const Authrouter = express.Router();
const {
  registerUser,
  loginUser,
  loginAdmin,
} = require("../controllers/auth.controllers");
const verifyUser = require("../controllers/verify.controllers");

Authrouter.post("/register", registerUser);
Authrouter.get("/verify/:token", verifyUser);
Authrouter.post("/login", loginUser);
Authrouter.post("/login/admin", loginAdmin);

module.exports = Authrouter;
