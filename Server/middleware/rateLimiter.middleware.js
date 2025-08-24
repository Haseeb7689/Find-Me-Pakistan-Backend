const rateLimit = require("express-rate-limit");

const rateLimiterMiddleware = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 6,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = rateLimiterMiddleware;
