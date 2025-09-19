// src/routes/print.routes.js
const express = require("express");
const multer = require("multer");
const { handlePrintRequest } = require("../controllers/print.controller");
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

router.post("/print", upload.single("document"), handlePrintRequest);

module.exports = router;