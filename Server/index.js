require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth.routes");
const missingPersonRoutes = require("./routes/missingPerson.routes");
const sightingRoutes = require("./routes/sighting.routes");
const rateLimiterMiddleware = require("./middleware/rateLimiter.middleware");
const adminRoutes = require("./routes/admin.routes");
const contactRouter = require("./routes/contactUs.routes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

mongoose
  .connect(process.env.CONN_STRING)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(() => {
    console.log("Error connecting to MongoDB");
  });

app.get("/", (req, res) => {
  const name = "Mani";
  res.send(`Welcome to my API, ${name}`);
});

app.set("trust proxy", 1);
app.use(rateLimiterMiddleware);
app.use("/auth", authRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/sighting", sightingRoutes);
app.use("/api/missing-persons", missingPersonRoutes);
app.use("/api/contact", contactRouter);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
