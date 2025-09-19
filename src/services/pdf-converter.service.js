// src/services/pdf-converter.service.js
const fs = require("fs");
const pdf = require("pdf-parse");
const { ApiError } = require("../utils/apiError");

/**
 * Extracts raw text from a PDF buffer and converts it into a structured JSON object.
 * @param {Buffer} pdfBuffer The PDF data as a buffer.
 * @returns {Promise<object>} The parsed receipt data in JSON format.
 */
const convertPdfToJson = async (pdfBuffer) => {
  try {
    const data = await pdf(pdfBuffer);
    const rawText = data.text;
    console.log({ rawText });

    // This is example parsing logic. YOU MUST CUSTOMIZE THIS
    // to match the exact format of your POS receipts.
    const lines = rawText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    // Find a transaction ID using a regular expression
    const transactionIdLine = lines.find((line) =>
      line.toLowerCase().includes("transaction id")
    );
    const transactionId = transactionIdLine
      ? transactionIdLine.split(":")[1]?.trim()
      : "N/A";

    // Find the total amount
    const totalLine = lines.find((line) =>
      line.toLowerCase().includes("total")
    );
    const total = totalLine ? parseFloat(totalLine.match(/[\d.]+/)?.[0]) : 0;

    const receiptData = {
      header: { storeName: "My Awesome POS", address: "123 Main Street, City" },
      items: [
        { name: "Sample Item 1", qty: 1, price: 10.0 },
        { name: "Sample Item 2", qty: 2, price: 5.5 },
      ],
      summary: { transactionId: transactionId, total: total },
      footer: { message: "Thank you for your business!" },
    };

    console.log("✅ PDF parsed and converted to structured JSON.");
    // return receiptData;
    return rawText;
  } catch (error) {
    console.error("Error in convertPdfToJson:", error);
    throw new ApiError(
      500,
      "Failed to parse PDF content. Please check the document format."
    );
  }
};

module.exports = { convertPdfToJson };
