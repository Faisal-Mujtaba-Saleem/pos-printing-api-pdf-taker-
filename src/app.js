// src/app.js
const express = require("express");
const printRoutes = require("./routes/print.routes");
const { ApiError } = require("./utils/apiError");

const app = express();

// Middleware to parse JSON bodies from incoming requests.
app.use(express.json({ limit: "10mb" }));

// Route handler for all print-related API endpoints.
app.use("/api", printRoutes);

// Global Error Handler: This middleware catches any unhandled errors
// and sends a structured JSON response to the client.
app.use((err, req, res, next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }
  console.error("Unhandled Error:", err);
  res.status(500).json({ success: false, message: "Internal Server Error" });
});

module.exports = app;