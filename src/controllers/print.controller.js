// src/controllers/print.controller.js
const { convertPdfToJson } = require("../services/pdf-converter.service");
const { printReceipt } = require("../services/printer.service");
const { ApiError } = require("../utils/apiError");

const handlePrintRequest = async (req, res, next) => {
  try {
    const { printerName, copies = 1 } = JSON.parse(req.body.data);
    console.log({ printerName, copies });

    // Validate if a document file was provided.
    if (!req.file) {
      throw new ApiError(400, "No document file provided.");
    }

    const documentBuffer = req.file.buffer;
    const documentType = req.file.mimetype;

    // Validate the file type.
    if (documentType !== "application/pdf") {
      throw new ApiError(
        400,
        "Unsupported file type. Only PDF files are allowed."
      );
    }

    // Validate that a printer name was provided.
    if (!printerName) {
      throw new ApiError(400, "Printer name is required.");
    }

    // Convert the PDF content to structured data.
    const receiptData = await convertPdfToJson(documentBuffer);
    console.log({ receiptData });
    
    // Call the print service with the specified options.
    await printReceipt(receiptData, printerName, copies);

    res.status(200).json({
      success: true,
      message: `Document has been sent to the POS printer (${copies} copies).`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handlePrintRequest };
